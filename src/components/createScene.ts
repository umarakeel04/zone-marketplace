import { resting } from "./pageMotion";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { StoryIndex } from "../data/stories";
export function createScene(index: StoryIndex, base: string, tint: string) {
  const r = new T.WebGLRenderer({ alpha: true, antialias: true }),
    s = new T.Scene(),
    c = new T.OrthographicCamera(-4.15, 4.15, 3.55, -4.75, 0.1, 100);
  r.setSize(560, 560, false);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  c.position.set(6, 6, 11);
  c.lookAt(0, 2, 0);
  const g = new T.Group();
  s.add(g, new T.HemisphereLight(0xfffaff, 0xd1eeee, 1.85));
  const light = new T.DirectionalLight(0xfff5de, 2.4);
  light.position.set(-4, 9, 5);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.bias = -0.0004;
  light.shadow.normalBias = 0.015;
  s.add(light);
  const paint = new T.Color(base);
  const lightPaint = new T.Color(tint);
  const middle = paint.clone().lerp(lightPaint, 0.33).getHex();
  const white = 0xfffaf0,
    green = paint.getHex(),
    dark = paint.clone().multiplyScalar(0.27).getHex(),
    gold = 0xff9419;
  function add(geo: T.BufferGeometry, color: number, x: number, y: number, z: number) {
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color, roughness: 0.52 }));
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return m;
  }
  function box(x: number, y: number, z: number, w: number, h: number, d: number, col: number, b = 0.06) {
    return add(new RoundedBoxGeometry(w, h, d, 4, b), col, x, y, z);
  }
  function ball(x: number, y: number, z: number, a: number, b: number, d: number, col: number) {
    const m = add(new T.SphereGeometry(1, 36, 26), col, x, y, z);
    m.scale.set(a, b, d);
    return m;
  }
  if (index === 0) {
    box(0, -0.15, 0, 5.7, 0.43, 4.5, green, 0.2);
    box(0, 0.03, 0, 5.8, 0.34, 4.6, lightPaint.getHex(), 0.16);
    box(0, 1.58, -0.25, 4, 2.8, 2.7, white, 0.17);
    box(0, 3, -0.25, 4.25, 0.26, 2.95, green, 0.12);
    box(0, 3.15, -0.25, 4.32, 0.22, 3, middle, 0.1);
    box(0, 3.26, -0.25, 3.94, 0.04, 2.65, green);
    for (const [x, w, y, h, z] of [
      [-0.68, 2.14, 1.26, 1.63, 1.12],
      [1.15, 1.08, 1.16, 1.97, 1.12],
      [2, 1.55, 1.4, 1.42, -0.28],
    ]) {
      const side = x == 2;
      function pane(a: number, b: number, width: number, height: number, depth: number, col: number) {
        const m = box(x + (side ? depth : a), b, z + (side ? -a : depth), width, height, 0.08, col);
        if (side) m.rotation.y = Math.PI / 2;
      }
      pane(0, y, w, h, 0, dark);
      pane(0, y, w - 0.17, h - 0.17, 0.05, middle);
      pane(0, y, 0.06, h, 0.1, dark);
      for (const a of [-0.24, -0.13]) pane(a, y, 0.05, h * 0.58, 0.11, white);
    }
    box(-0.68, 0.46, 1.28, 2.32, 0.13, 0.44, white);
    box(1.15, 0.25, 1.4, 1.34, 0.18, 0.74, white);
    ball(0.84, 1.12, 1.31, 0.07, 0.07, 0.07, gold);
    for (let i = -4; i <= 4; i++) {
      const col = i % 2 ? white : green,
        x = i * 0.48;
      box(x, 2.61, 1.38, 0.495, 0.22, 1.14, col, 0.08).rotation.x = 0.53;
      box(x, 2.22, 1.84, 0.49, 0.42, 0.23, col, 0.115);
      ball(x, 2.11, 1.84, 0.244, 0.22, 0.116, col);
    }
    for (const [x, z, h] of [
      [-2.34, 1.25, 0.95],
      [2.37, 0.84, 1.12],
      [2.39, -1.12, 1.43],
    ]) {
      add(new T.CylinderGeometry(0.31, 0.23, 0.48, 36), 0xffaa51, x, 0.44, z);
      ball(x, 0.58 + h * 0.5, z, 0.39, h * 0.6, 0.39, 0x27be76);
    }
    for (const [x, y, z, w] of [
      [-1.23, 0.54, 1.7, 0.6],
      [-0.66, 0.45, 1.74, 0.43],
    ]) {
      box(x, y, z, w, w, 0.48, 0xf7aa52);
      box(x, y, z, w * 0.24, w + 0.012, 0.49, 0xffdc8b);
    }
    const pin = new T.Group();
    g.add(pin);
    const shape = new T.Shape();
    shape.moveTo(0, -1);
    shape.bezierCurveTo(-0.25, -0.69, -0.75, -0.13, -0.75, 0.27);
    shape.absarc(0, 0.27, 0.75, Math.PI, 0, true);
    shape.bezierCurveTo(0.75, -0.13, 0.25, -0.69, 0, -1);
    const hole = new T.Path();
    hole.absarc(0, 0.27, 0.34, 0, Math.PI * 2, false);
    shape.holes.push(hole);
    pin.add(
      add(
        new T.ExtrudeGeometry(shape, {
          depth: 0.2,
          bevelSegments: 6,
          bevelSize: 0.065,
          bevelThickness: 0.07,
          curveSegments: 40,
        }),
        gold,
        0,
        0,
        0,
      ),
    );
    pin.scale.setScalar(0.87);
    pin.position.set(0, 4.35, -0.2);
    pin.rotation.y = 0.21;
  } else {
    c.position.set(index === 1 ? -4 : 5, 4.7, 12);
    c.lookAt(0, 2, 0);
    const enamel = green,
      mint = middle,
      ice = lightPaint.getHex();
    if (index === 1) {
      box(0, 1.6, 0, 5.7, 4, 0.48, enamel, 0.23);
      box(0, 1.6, 0.22, 5.52, 3.82, 0.23, ice, 0.11);
      box(0, 3.58, 0, 1.28, 1, 0.66, dark, 0.18);
      box(0, 3.62, 0.36, 0.84, 0.16, 0.1, white);
      box(0, 4.24, -0.08, 0.72, 1.25, 0.23, middle);
      ball(-1.37, 1.76, 0.37, 1.05, 1.05, 0.11, lightPaint.getHex());
      ball(-1.37, 2.03, 0.52, 0.41, 0.41, 0.22, enamel);
      ball(-1.37, 1.21, 0.5, 0.73, 0.39, 0.21, enamel);
      for (let i = 0; i < 3; i++)
        box(1 - i * 0.15, 2.36 - i * 0.54, 0.39, 2.36 - i * 0.3, 0.22, 0.14, i ? middle : dark);
      for (let i = 0; i < 10; i++)
        box(-2.13 + i * 0.23, 0.32, 0.37, i % 3 ? 0.09 : 0.17, 0.4, 0.08, dark);
      for (let i = 0; i < 12; i++)
        ball(
          1.91 + 0.84 * Math.sin((i * Math.PI) / 6),
          0.44 + 0.84 * Math.cos((i * Math.PI) / 6),
          0.62,
          0.36,
          0.36,
          0.25,
          mint,
        );
      ball(1.91, 0.44, 0.65, 1, 1, 0.31, mint);
      box(1.55, 0.32, 0.99, 0.73, 0.2, 0.15, white, 0.07).rotation.z = -0.8;
      box(2.13, 0.47, 0.99, 1.18, 0.2, 0.15, white, 0.07).rotation.z = 0.86;
    } else {
      box(0, 1.08, 0, 4.4, 3.65, 2.05, enamel, 0.24);
      box(0, 2.89, 0, 4.02, 0.08, 1.66, dark);
      for (const z of [-0.78, 0.78]) {
        add(new T.TorusGeometry(1, 0.15, 20, 60, Math.PI), gold, 0, 3.45, z);
        for (const x of [-1, 1]) box(x, 3.17, z, 0.3, 0.75, 0.3, gold, 0.15);
      }
      for (const x of [-1, 1]) ball(x, 2.43, 1.03, 0.16, 0.16, 0.07, gold);
      ball(0, 1, 1.04, 0.91, 0.91, 0.12, white);
      for (const y of [0.6, 1.4]) box(0, y, 1.19, 0.93, 0.19, 0.12, enamel);
      box(0, 1, 1.19, 1.18, 0.19, 0.12, enamel).rotation.z = 0.83;
      box(1.92, -0.04, 1.12, 1.65, 1.39, 1.5, 0xff9d32, 0.13);
      box(1.92, -0.04, 1.12, 0.34, 1.42, 1.52, 0xffdf84);
      box(1.92, 0.53, 1.12, 1.69, 0.31, 1.53, gold);
      for (const x of [-1, 1])
        add(new T.TorusGeometry(0.25, 0.08, 12, 36), gold, 1.92 + x * 0.26, 0.91, 1.12).rotation.z =
          x * 0.5;
    }
  }
  // Rendering is on-demand: the React component decides when the angle changes.
  function draw(yaw: number, { x, y, travel } = resting) {
    const side = index === 1 ? -1 : 1;
    g.rotation.set(y * 0.14, yaw + x * 0.42 + side * travel * 0.65, -x * 0.045);
    g.position.set(x * 0.18, -y * 0.14 + travel * 0.28, 0);
    light.position.set(-4 + x * 3, 9 - y * 2, 5);
    r.render(s, c);
  }
  function dispose() {
    const geometries = new Set<T.BufferGeometry>();
    const materials = new Set<T.Material>();
    s.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        geometries.add(obj.geometry);
        (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((material) =>
          materials.add(material),
        );
      }
    });
    geometries.forEach((geo) => geo.dispose());
    materials.forEach((material) => material.dispose());
    light.shadow.dispose();
    r.dispose();
    r.forceContextLoss();
  }
  return { canvas: r.domElement, draw, dispose };
}
