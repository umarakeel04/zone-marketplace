import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ShoppingCart, Laptop, Gift, BedDouble, Scissors } from "lucide-react";
import type { Category } from "../data/categories";
import { land } from "../data/earth";

type Point = [number, number, number];
const pi = Math.PI,
  rad = pi / 180;
function xyz([lon, lat]: [number, number]): Point {
  const a = lon * rad,
    b = lat * rad;
  return [Math.sin(a) * Math.cos(b), -Math.sin(b), Math.cos(a) * Math.cos(b)];
}
const points = land.map(xyz);
const coordinates: [number, number][] = [
  [-74, 40],
  [-1, 51],
  [3, 6],
  [31, 30],
  [55, 25],
  [77, 13],
  [104, 1],
  [139, 36],
  [116, 40],
  [151, -34],
  [-46, -24],
  [18, -34],
  [-122, 38],
  [-99, 19],
  [-70, -33],
  [37, 56],
  [90, 23],
  [72, 19],
];
const cities = coordinates.map(xyz);
const routes = [
  [0, 1],
  [1, 4],
  [1, 2],
  [1, 15],
  [2, 5],
  [4, 5],
  [5, 6],
  [5, 8],
  [5, 11],
  [6, 7],
  [6, 9],
  [3, 8],
  [11, 2],
  [0, 10],
  [10, 2],
  [12, 0],
  [13, 14],
  [12, 7],
  [14, 10],
  [17, 16],
  [15, 8],
].map(([a, b]) =>
  Array.from({ length: 71 }, (_, i): Point => {
    const t = i / 70,
      v = cities[a].map((n, j) => n * (1 - t) + cities[b][j] * t);
    const scale = (1 + 0.22 * Math.sin(pi * t)) / Math.hypot(...v);
    return [v[0] * scale, v[1] * scale, v[2] * scale];
  }),
);

const nodes = [
  {
    name: "Groceries",
    icon: ShoppingCart,
    left: "20%",
    top: "23%",
    angle: "-10deg",
    color: "#009e81",
  },
  {
    name: "Electronics",
    icon: Laptop,
    left: "79%",
    top: "20%",
    angle: "10deg",
    color: "#6069d9",
  },
  {
    name: "Gifts",
    icon: Gift,
    left: "92%",
    top: "54%",
    angle: "8deg",
    color: "#f28228",
  },
  {
    name: "Hotels",
    icon: BedDouble,
    left: "77%",
    top: "84%",
    angle: "-6deg",
    color: "#008e83",
  },
  {
    name: "Salons",
    icon: Scissors,
    left: "17%",
    top: "73%",
    angle: "-10deg",
    color: "#d45983",
  },
] as const;

function renderGlobe(
  ctx: CanvasRenderingContext2D,
  size: number,
  yaw: number,
  time: number,
) {
  ctx.setTransform(size / 620, 0, 0, size / 620, size / 2, size / 2);
  ctx.clearRect(-310, -310, 620, 620);
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  function project([x, y, z]: Point): Point {
    const d = z * c - x * s;
    return [
      (x * c + z * s) * 211,
      (y * 0.94 + d * 0.341) * 211,
      d * 0.94 - y * 0.341,
    ];
  }
  function circle(
    x: number,
    y: number,
    r: number,
    color: string | CanvasGradient,
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, pi * 2);
    ctx.fill();
  }
  ctx.lineWidth = 0.7;
  for (let k = 0; k < 2; k++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 295, 119, k ? -0.49 : 0.37, 0, pi * 2);
    ctx.strokeStyle = "#849aff70";
    ctx.stroke();
  }
  const grad = ctx.createRadialGradient(-70, -105, 8, 0, 0, 213);
  ["#304898", "#192e78", "#101e58", "#0d1448", "#3348b7", "#92eaff"].forEach(
    (col, i) => grad.addColorStop([0, 0.47, 0.77, 0.91, 0.978, 1][i], col),
  );
  ctx.shadowBlur = 44;
  ctx.shadowColor = "#415fff";
  circle(0, 0, 211, grad);
  ctx.shadowBlur = 0;
  for (let k = 0; k < 12; k++) {
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      Math.max(1, Math.abs(Math.cos(yaw + (k * pi) / 12)) * 211),
      211,
      0,
      0,
      pi * 2,
    );
    ctx.strokeStyle = "#738dfc25";
    ctx.stroke();
  }
  for (const p of points) {
    const [x, y, z] = project(p);
    if (z > 0)
      circle(
        x,
        y,
        0.65 + 1.19 * z,
        y < -50 ? "#92dfff" : x > 40 ? "#928dff" : "#669aff",
      );
  }
  routes.forEach((route, i) => {
    const path = route.map(project);
    ctx.beginPath();
    let first = true;
    for (const [x, y, z] of path) {
      if (z < 0 && x * x + y * y < 44521) {
        first = true;
        continue;
      }
      if (first) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      first = false;
    }
    ctx.strokeStyle = i % 3 ? "#7ceaffca" : "#dbb8ff";
    ctx.lineWidth = 1.25;
    ctx.stroke();
    const [x, y, z] = path[Math.floor((time / 48 + i * 17) % 70)];
    if (z > 0) {
      circle(x, y, 6, "#9ceaff33");
      circle(x, y, 2.4, "white");
    }
  });
  for (const p of cities) {
    const [x, y, z] = project(p);
    if (z <= 0) continue;
    circle(x, y, 11, "#8fdcff36");
    circle(x, y, 6, "#46e7ff88");
    circle(x, y, 3.3, "#fff");
  }
}

export default function Globe({
  onSearch,
}: {
  onSearch: (query: Category) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const yaw = useRef(-49 * rad),
    time = useRef(0),
    drag = useRef<number | null>(null);
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(false);
  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx)
      renderGlobe(ctx, canvas.width, yaw.current, time.current);
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) renderGlobe(ctx, canvas.width, yaw.current, time.current);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !visible || !motion) return;
    let id = 0,
      last = 0;
    function frame(now: number) {
      if (now - last >= 33) {
        if (drag.current === null) yaw.current += 0.002;
        time.current = now;
        renderGlobe(ctx!, canvas!.width, yaw.current, now);
        last = now;
      }
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [visible, motion]);
  return (
    <div className="art">
      <canvas
        ref={canvasRef}
        width={1100}
        height={1100}
        tabIndex={0}
        aria-label="Marketplace globe. Drag or use the left and right arrows to rotate."
        onPointerDown={(e) => {
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          yaw.current +=
            ((e.clientX - drag.current) * 4) / e.currentTarget.clientWidth;
          drag.current = e.clientX;
          draw();
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            yaw.current += e.key === "ArrowRight" ? 0.25 : -0.25;
            draw();
          }
        }}
      />
      {nodes.map(({ name, icon: Icon, left, top, angle, color }) => (
        <button
          key={name}
          type="button"
          className="node"
          aria-label={name}
          style={{ left, top, "--a": angle, "--ink": color } as CSSProperties}
          onClick={() => onSearch(name)}
        >
          <Icon />
        </button>
      ))}
      <div className="controls">
        <button
          type="button"
          id="pause"
          aria-label={motion ? "Pause globe" : "Play globe"}
          onClick={() => setMotion((v) => !v)}
        >
          {motion ? "❚❚" : "▷"}
        </button>{" "}
        Drag to rotate
      </div>
    </div>
  );
}
