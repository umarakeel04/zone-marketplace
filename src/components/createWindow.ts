import * as T from "three";
import type { WindowFrame } from "./useWindowMotion";
import type { Sector } from "../data/sectors";

const cameraDistance = 4.88;

function painted(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  return new T.CanvasTexture(canvas);
}

// Equirectangular studio. Softboxes above left, reflected floor, strip on the right.
function softboxes() {
  const map = painted(768, 384, (c) => {
    const wash = c.createLinearGradient(0, 0, 0, 384);
    ["#b3bec7", "#111826", "#666871", "#14161a", "#b7a999"].forEach((x, i) =>
      wash.addColorStop(i / 4, x),
    );
    c.fillStyle = wash;
    c.fillRect(0, 0, 768, 384);
    for (const [x, y, w, h, angle] of [
      [675, 77, 183, 88, -0.36],
      [534, 169, 18, 210, 0.22],
      [176, 87, 240, 46, 0.19],
      [638, 276, 230, 37, 0.04],
      [18, 176, 34, 185, 0.18],
      [346, 192, 25, 324, -0.3],
    ]) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.fillStyle = "#fff";
      c.fillRect(-w / 2, -h / 2, w, h);
      c.restore();
    }
    c.fillStyle = "#17191e";
    c.beginPath();
    c.moveTo(578, 244);
    c.lineTo(720, 114);
    c.lineTo(740, 204);
    c.fill();
  });
  map.mapping = T.EquirectangularReflectionMapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Closed 2.00 × 1.72 × 0.12 lathed section. The corners have a 0.015 radius.
function silver() {
  const points: T.Vector2[] = [];
  for (const [r, z, start] of [
    [0.985, 0.045, 0],
    [0.875, 0.045, 90],
    [0.875, -0.045, 180],
    [0.985, -0.045, 270],
  ]) {
    for (let i = 0; i <= 6; i++) {
      const a = ((start + i * 15) * Math.PI) / 180;
      points.push(new T.Vector2(r + 0.015 * Math.cos(a), z + 0.015 * Math.sin(a)));
    }
  }
  points.push(points[0].clone());
  const geometry = new T.LatheGeometry(points, 240).rotateX(Math.PI / 2);
  const normals = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  // Index v by distance around the profile so long faces get enough brushing lines.
  let distance = 0;
  for (let i = 0; i < points.length; i++) {
    if (i) distance += points[i].distanceTo(points[i - 1]);
    for (let j = 0; j <= 240; j++) {
      const k = j * points.length + i;
      uv.setY(k, distance / 0.5);
      if (i === 6 || i === 7) {
        const angle = (j * Math.PI) / 120,
          slope = i === 6 ? 0.09 : -0.09;
        normals.setXYZ(k, Math.sin(angle) * slope, -Math.cos(angle) * slope, 0.996);
      }
      if (!i || i === points.length - 1)
        normals.setXYZ(k, Math.sin((j * Math.PI) / 120), -Math.cos((j * Math.PI) / 120), 0);
    }
  }
  const grain = painted(256, 512, (c) => {
    for (let j = 0; j < 512; j++) {
      const n = j > 348 && j < 376 ? 52 : 152 + 53 * Math.sin(j * 47.47) + 24 * Math.cos(j * 23.7);
      c.fillStyle = "rgb(" + n + "," + n + "," + n + ")";
      c.fillRect(0, j, 256, 1);
    }
  });
  grain.anisotropy = 4;
  const mat = new T.MeshStandardMaterial({
    color: 0xf6f6f9,
    metalness: 0.96,
    roughness: 0.32,
    roughnessMap: grain,
    envMapIntensity: 1.25,
  });
  return new T.Mesh(geometry, mat);
}

function floor() {
  const map = painted(256, 96, (c) => {
    c.scale(128, 48);
    const shadow = c.createRadialGradient(1, 1, 0, 1, 1, 1);
    shadow.addColorStop(0, "rgba(0,0,0,.82)");
    shadow.addColorStop(0.45, "rgba(0,0,0,.38)");
    shadow.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = shadow;
    c.fillRect(0, 0, 2, 2);
  });
  const mesh = new T.Mesh(
    new T.PlaneGeometry(2.4, 0.29),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  mesh.position.set(0.05, -1.19, -0.46);
  mesh.renderOrder = -1;
  return mesh;
}

function cotton(map: T.Texture) {
  const weave = painted(64, 64, (c) => {
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const over = ((x >> 3) + (y >> 3)) % 2;
        const n = 123 + 75 * Math.sin(((over ? x : y) * Math.PI) / 4) + 18 * Math.sin(x * 17 + y * 7);
        c.fillStyle = "rgb(" + n + "," + n + "," + n + ")";
        c.fillRect(x, y, 1, 1);
      }
    }
  });
  weave.wrapS = weave.wrapT = T.RepeatWrapping;
  weave.repeat.set(44, 44);
  // Rear loop, gathered waist and flared front pleats. Preserve the projected
  // weave at rest by compensating for each vertex's distance from the camera.
  const geometry = new T.PlaneGeometry(2.31, 2.31, 152, 144);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    const roll = Math.tanh((y - 0.13) * 3.6);
    const gathered = Math.atan2(x - 0.2, 0.15 - y) * 14;
    const folds =
      y < 0
        ? Math.sin(gathered) * 0.068 + Math.sin(gathered * 2 + 0.3) * 0.017
        : 0.056 * Math.sin(23 * y + 3 * Math.sin(x * 4));
    const z =
      -0.5 * roll +
      0.235 * x +
      0.06 +
      0.1 * Math.cos(5 * x + 2 * y) +
      folds * Math.min(1, Math.abs(y) * 4);
    p.setXYZ(
      i,
      (0.9 * x + 0.234) * (1 - z / cameraDistance),
      (0.9 * y - 0.083) * (1 - z / cameraDistance),
      z,
    );
  }
  geometry.computeVertexNormals();
  return new T.Mesh(
    geometry,
    new T.MeshStandardMaterial({
      map,
      transparent: true,
      roughness: 0.89,
      bumpMap: weave,
      bumpScale: 0.002,
      side: T.DoubleSide,
    }),
  );
}

function product(name: Sector["word"], maps: T.Texture[]) {
  const group = new T.Group();
  function photo(map: T.Texture, w: number, x: number, y: number, z: number) {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(w, (w * map.image.height) / map.image.width),
      new T.MeshBasicMaterial({ map, transparent: true }),
    );
    mesh.position.set(x, y, z);
    group.add(mesh);
  }
  if (name === "LOOM") group.add(cotton(maps[0]));
  if (name === "TABLE") {
    photo(maps[0], 2.08, 0, 0.025, 0.54);
    photo(maps[1], 0.35, -0.95, 0.64, 0.52);
    photo(maps[2], 0.27, 0.96, -0.68, 0.55);
  }
  if (name === "SOUND") photo(maps[0], 1.86, -0.015, 0.04, 0.48);
  return group;
}

export function createWindow(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL 2 is unavailable");
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 15);
  camera.position.z = cameraDistance;
  const scene = new T.Scene();
  const ring = silver();
  ring.rotation.set(-0.11, -0.27, -0.05, "YXZ");
  scene.environment = softboxes();
  const key = new T.DirectionalLight(0xfff7e9, 2.1);
  key.position.set(-3, 5, 4);
  const rim = new T.DirectionalLight(0xe2f8ff, 1.25);
  rim.position.set(4, 1.2, -2);
  const fill = new T.HemisphereLight(0xffffff, 0xffffff, 1.86);
  scene.add(key, rim, fill, ring, floor());
  const aperture = { value: 1 };
  const resolution = { value: 1 };

  // Mask the product in screen space. Only the solid rim remains at the cut.
  function mask(mesh: T.Object3D) {
    if (!(mesh instanceof T.Mesh)) return;
    mesh.material.onBeforeCompile = (shader: T.WebGLProgramParametersWithUniforms) => {
      shader.uniforms.aperture = aperture;
      shader.uniforms.resolutionX = resolution;
      shader.fragmentShader =
        `
        uniform float aperture;
        uniform float resolutionX;
      ` +
        shader.fragmentShader.replace(
          "#include <alphamap_fragment>",
          `
        #include <alphamap_fragment>
        float x = abs(2.0 * gl_FragCoord.x / resolutionX - 1.0);
        diffuseColor.a *= smoothstep(x, x + 0.09, aperture * 1.1);
      `,
        );
    };
  }
  const models = new Map<Sector, T.Group>();
  const loading = new Map<Sector, Promise<void>>();
  let disposed = false;

  function prepare(sector: Sector) {
    let pending = loading.get(sector);
    if (!pending) {
      pending = Promise.all(
        sector.objects.map(async (url) => {
          const image = new Image();
          image.src = url;
          await image.decode();
          return image;
        }),
      )
        .then((images) => {
          if (disposed) return;
          const maps = images.map((image) => {
            const texture = new T.Texture(image);
            texture.colorSpace = T.SRGBColorSpace;
            texture.needsUpdate = true;
            return texture;
          });
          const model = product(sector.word, maps);
          model.traverse(mask);
          model.visible = false;
          models.set(sector, model);
          scene.add(model);
        })
        .catch((error) => {
          loading.delete(sector);
          throw error;
        });
      loading.set(sector, pending);
    }
    return pending;
  }

  function resize() {
    // The DOM fixes a square camera gate even on narrow or very wide screens.
    const side = Math.min(1200, Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 1.75)));
    if (side && side !== canvas.width) renderer.setSize(side, side, false);
  }

  function draw(sector: Sector, yaw: number, frame?: WindowFrame) {
    const model = models.get(sector);
    if (!model || disposed || renderer.getContext().isContextLost()) return false;
    for (const entry of models.values()) entry.visible = entry === model;
    // The ring and textile share a pivot. The two photographs travel a
    // much shorter arc, with the nearer leaves on independent depth planes.
    const open = frame?.aperture ?? 1;
    const side = frame?.side ?? 0;
    resolution.value = canvas.width;
    aperture.value = open;
    ring.rotation.x = -0.11 * open;
    ring.rotation.y = open * (-0.27 + yaw) + ((1 - open) * side * Math.PI) / 2;
    model.visible = open > 0;
    model.position.z = -0.19 * (frame?.distance ?? 0);
    model.rotation.y = sector.word === "LOOM" ? yaw : yaw * 0.23;
    model.position.x = sector.word === "LOOM" ? 0 : yaw * 0.12;
    if (frame) fill.groundColor.set(frame.from).lerp(new T.Color(frame.to), frame.blend);
    else fill.groundColor.set(sector.colour);
    fill.groundColor.lerp(new T.Color(0xffffff), 0.6);
    renderer.render(scene, camera);
    return !renderer.getContext().isContextLost();
  }

  function dispose() {
    disposed = true;
    scene.traverse((node) => {
      if (!(node instanceof T.Mesh)) return;
      node.geometry.dispose();
      const material = node.material;
      material.map?.dispose();
      material.bumpMap?.dispose();
      material.roughnessMap?.dispose();
      material.dispose();
    });
    scene.environment?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    models.clear();
    loading.clear();
  }
  return { prepare, draw, resize, dispose, has: (sector: Sector) => models.has(sector) };
}

export type WindowStudio = ReturnType<typeof createWindow>;
