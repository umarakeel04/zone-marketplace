import type { Pose } from "./pageMotion";
import * as T from "three";
import type { Sector } from "../data/sectors";
import type { WindowFrame } from "./useWindowMotion";

// Each photographed subject has its own short arc of travel. The fabric has
// a much deeper gathered fold and a separate high frequency thread texture.
function modelFor(sector: Sector, index: number, photo: HTMLImageElement) {
  const map = new T.Texture(photo);
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  const fabric = sector.word === "LOOM" && index === 1;
  const geometry = new T.PlaneGeometry(1, 1, fabric ? 128 : 48, fabric ? 128 : 48);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    let depth: number;
    if (fabric) {
      const fold = Math.tanh((y - 0.05) * 9);
      const gather = Math.atan2(x - 0.08, 0.07 - y) * 14;
      const pleat =
        y < 0
          ? Math.sin(gather) * 0.039 + Math.sin(gather * 2) * 0.009
          : 0.035 * Math.sin(53 * y + 3 * Math.sin(x * 9));
      depth = -0.18 * fold + 0.04 * Math.cos(13 * x + 5 * y) + pleat * Math.min(1, Math.abs(y) * 11);
    } else if (sector.word === "TABLE") {
      const radial = Math.hypot(2 * x, 2.6 * y);
      depth =
        0.048 * Math.tanh((radial - 0.8) * 10) + 0.04 * Math.exp(-65 * (y - x * 0.71) ** 2) - y * 0.14;
    } else if (sector.word === "SOUND" && index === 0) {
      const cup = (cx: number, cy: number) => Math.exp(-((x - cx) ** 2 * 26 + (y - cy) ** 2 * 16));
      depth = 0.16 * cup(0.13, -0.19) - 0.11 * cup(-0.2, -0.2) + 0.035 * Math.sin(x * 8);
    } else if (index === 0) {
      const u = (x + 0.09) * 2.5;
      const flap = 0.035 * Math.exp(-((y + 0.05 + x * 0.16) ** 2) * 370);
      depth = 0.12 * (1 - u * u) + flap - 0.055 * Math.tanh((y - 0.15) * 14);
    } else {
      depth = 0.09 * Math.cos(x * 5 + y * 2);
    }
    p.setZ(i, depth);
  }
  geometry.computeVertexNormals();
  const material = new T.MeshStandardMaterial({
    map,
    transparent: true,
    depthWrite: false,
    roughness: fabric ? 0.84 : 0.56,
  });
  if (fabric) {
    const data = new Uint8Array(64 * 64);
    for (let i = 0; i < data.length; i++) {
      const x = i % 64,
        y = i >> 6;
      data[i] = 127 + 96 * Math.sin(((((x >> 3) + (y >> 3)) % 2 ? x : y) * Math.PI) / 4);
    }
    const weave = new T.DataTexture(data, 64, 64, T.RedFormat);
    weave.wrapS = weave.wrapT = T.RepeatWrapping;
    weave.repeat.set(23, 23);
    weave.generateMipmaps = true;
    weave.minFilter = T.LinearMipmapLinearFilter;
    weave.needsUpdate = true;
    material.bumpMap = weave;
    material.bumpScale = 0.003;
  }
  const mesh = new T.Mesh(geometry, material);
  mesh.renderOrder = [2, 1, 3, 4][index];
  return mesh;
}

export function createWindow(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 12000);
  camera.position.z = 5000;
  const key = new T.DirectionalLight(0xfff9e9, 1.15);
  key.position.set(-4, 5, 6);
  const edge = new T.DirectionalLight(0xffffff, 0.75);
  edge.position.set(4, 1.2, 1);
  const fill = new T.HemisphereLight(0xffffff, 0xfff5eb, 2.03);
  scene.add(key, fill, edge);
  const models = new Map<Sector, ReturnType<typeof modelFor>[]>();
  const loading = new Map<Sector, Promise<void>>();
  let disposed = false;
  function prepare(sector: Sector) {
    let pending = loading.get(sector);
    if (!pending) {
      pending = Promise.all(
        sector.objects.map(async (src) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          return image;
        }),
      )
        .then((images) => {
          if (disposed) return;
          const meshes = images.map((img, index) => modelFor(sector, index, img));
          models.set(sector, meshes);
          for (const mesh of meshes) {
            mesh.visible = false;
            scene.add(mesh);
          }
        })
        .catch((error) => {
          loading.delete(sector);
          throw error;
        });
      loading.set(sector, pending);
    }
    return pending;
  }

  // Use the same layout boxes for the accessible still and WebGL so the
  // first drawn frame doesn't disturb the type or the user's search.
  let width = 0,
    height = 0;
  let boxes: { size: number; left: number; top: number }[] = [];
  function resize() {
    boxes = Array.from(canvas.parentElement!.querySelectorAll<HTMLElement>(".subject"), (box) => ({
      size: box.offsetWidth,
      left: box.offsetLeft,
      top: box.offsetTop,
    }));
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 1.6, 2200 / width, 1400 / height);
    renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false);
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
  }

  function draw(sector: Sector, yaw: number, frame: WindowFrame | undefined, pose: Pose) {
    const meshes = models.get(sector);
    if (!meshes || disposed || !width || !height || renderer.getContext().isContextLost()) return false;
    for (const [entry, parts] of models) for (const mesh of parts) mesh.visible = entry === sector;
    const { x: lookX, y: lookY, travel } = pose;
    const compact = width < 901;
    const reach = Math.min(width * (compact ? 0.026 : 0.023), 42);
    const presence = frame?.presence ?? 1;
    const sweep = (frame?.side ?? 0) * (frame?.distance ?? 0);
    key.position.set(-4 + yaw * 12 + sweep * 3 + lookX * 3, 5 - lookY * 2.5, 6);
    edge.position.set(4, 1.2 + lookY * 1.6, 1 + lookX * 0.8);
    if (frame) edge.color.set(frame.from).lerp(new T.Color(frame.to), frame.blend);
    else edge.color.set(sector.colour);
    edge.color.lerp(new T.Color(0xffffff), 0.76);
    meshes.forEach((mesh, i) => {
      const { size, left, top } = boxes[i];
      const x = left + size / 2 - width / 2;
      const y = height / 2 - top - size / 2;
      const depth = [1, -0.7, 1.6, -1.4][i];
      // Move the foreground across the slower backdrop. Smaller objects
      // travel farther and break away as the visitor scrolls down.
      const drift = compact ? 0.08 : 0.22;
      const lift = i > 1 ? height * 0.19 : size * drift;
      const scale = 1 - (1 - presence) * 0.23 + travel * (compact ? 0.04 : 0.13) * depth;
      mesh.scale.setScalar(size * scale);
      mesh.position.set(
        x + size * (sweep * 0.41 + yaw * 0.38 * depth) + reach * depth * (lookX + travel * 0.6),
        y +
          depth * (size * (sweep * 0.29 + Math.sin(yaw) * 0.11) + travel * lift - reach * lookY * 0.72),
        depth * 100,
      );
      mesh.rotation.set(
        depth * (lookY * 0.14 - yaw * 0.22 + travel * 0.09),
        depth * (yaw * 0.79 + lookX * 0.2) + sweep * 0.48,
        depth * (0.18 * travel + 0.22 * sweep - 0.21 * yaw - lookX * (i > 1 ? 0.18 : 0.065)),
      );
      mesh.material.opacity = presence;
    });
    renderer.render(scene, camera);
    return !renderer.getContext().isContextLost();
  }
  function dispose() {
    disposed = true;
    for (const parts of models.values())
      for (const mesh of parts) {
        mesh.geometry.dispose();
        mesh.material.map?.dispose();
        mesh.material.bumpMap?.dispose();
        mesh.material.dispose();
      }
    renderer.dispose();
    renderer.forceContextLoss();
    models.clear();
    loading.clear();
  }
  return { draw, resize, prepare, dispose, has: (sector: Sector) => models.has(sector) };
}
export type WindowStudio = ReturnType<typeof createWindow>;
