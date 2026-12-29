import { watchMotion } from "./pageMotion";
import { useEffect, useRef, useState } from "react";
import {
  ShoppingCart,
  Laptop,
  Gift,
  BedDouble,
  Scissors,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";
import type { Category } from "../data/categories";
import { globeSurface, loadAtlas, project } from "./globeSurface";

type Point = [number, number, number];
const pi = Math.PI;
const rad = pi / 180;
const radius = 213;
const nodes = [
  { name: "Groceries", icon: ShoppingCart, left: "17%", top: "26%" },
  { name: "Electronics", icon: Laptop, left: "76%", top: "19%" },
  { name: "Gifts", icon: Gift, left: "90%", top: "52%" },
  { name: "Hotels", icon: BedDouble, left: "73%", top: "82%" },
  { name: "Salons", icon: Scissors, left: "17%", top: "74%" },
] as const;

function xyz([lon, lat]: number[]): Point {
  const a = lon * rad,
    b = lat * rad;
  return [Math.sin(a) * Math.cos(b), -Math.sin(b), Math.cos(a) * Math.cos(b)];
}

// A stylised network centred on southern India. These points are decorative,
// separate from the six selectable directory cities.
const hubs = [
  [77, 11],
  [72, 19],
  [77, 29],
  [55, 25],
  [104, 1],
  [139, 36],
  [31, 30],
  [18, -34],
  [0, 51],
  [-74, 40],
  [-46, -24],
  [151, -34],
].map(xyz);
const routes = [
  [0, 3],
  [0, 4],
  [0, 7],
  [2, 5],
  [1, 8],
  [3, 6],
  [4, 11],
  [8, 9],
  [9, 10],
  [7, 10],
].map(([a, b]) =>
  Array.from({ length: 61 }, (_, i): Point => {
    const t = i / 60;
    const v = hubs[a].map((n, j) => n * (1 - t) + hubs[b][j] * t);
    const scale = (1 + 0.14 * Math.sin(pi * t)) / Math.hypot(...v);
    return [v[0] * scale, v[1] * scale, v[2] * scale];
  }),
);

function renderGlobe(
  ctx: CanvasRenderingContext2D,
  yaw: number,
  surface: ReturnType<typeof globeSurface> | null,
  fallback: Point[],
) {
  const size = ctx.canvas.width;
  ctx.setTransform(size / 620, 0, 0, size / 620, size / 2, size / 2);
  ctx.clearRect(-310, -310, 620, 620);
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  const rotate = ([x, y, z]: Point) => project(x * c + z * s, y, z * c - x * s);
  function dot(x: number, y: number, r: number, color: string | CanvasGradient) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * pi);
    ctx.fillStyle = color;
    ctx.fill();
  }

  if (surface) {
    ctx.drawImage(surface(yaw), -radius, -radius, radius * 2, radius * 2);
  } else {
    const shade = ctx.createRadialGradient(-84, -97, 0, 0, 0, radius);
    shade.addColorStop(0, "#417568");
    shade.addColorStop(1, "#01241f");
    dot(0, 0, radius, shade);
    for (const point of fallback) {
      const [x, y, z] = rotate(point);
      if (z > 0) dot(x * radius, y * radius, 0.6 + 1.4 * z, "#eac384");
    }
  }
  const edge = ctx.createRadialGradient(0, 0, radius * 0.88, 0, 0, radius);
  edge.addColorStop(0, "#fffce200");
  edge.addColorStop(0.9, "#fffce21a");
  edge.addColorStop(1, "#fffce2b0");
  dot(0, 0, radius, edge);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = "#fff3ccbb";
  for (const route of routes) {
    ctx.beginPath();
    let visible = false;
    for (const point of route) {
      const [x, y, z] = rotate(point);
      if (z < 0 && x * x + y * y < 1) {
        visible = false;
        continue;
      }
      if (visible) ctx.lineTo(x * radius, y * radius);
      else ctx.moveTo(x * radius, y * radius);
      visible = true;
    }
    ctx.stroke();
  }
  for (const point of hubs) {
    const [x, y, z] = rotate(point);
    if (z <= 0) continue;
    dot(x * radius, y * radius, 6, "#ffe6bb57");
    dot(x * radius, y * radius, 2.7, "#fffcde");
  }
}

export default function Globe({
  onSearch,
  tone,
}: {
  tone: string;
  onSearch: (query: Category) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const look = useRef(0);
  const surface = useRef<ReturnType<typeof globeSurface> | null>(null);
  const fallback = useRef<Point[]>([]);
  const yaw = useRef(-65 * rad),
    drag = useRef<number | null>(null);
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(false);
  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) renderGlobe(ctx, yaw.current + look.current, surface.current, fallback.current);
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    canvas.width = canvas.height = Math.min(1200, Math.max(640, Math.round(canvas.clientWidth * 1.6)));
    draw();
    void loadAtlas()
      .then((map) => {
        if (disposed) return;
        surface.current = globeSurface(Math.round((canvas.width * radius) / 310), map, tone);
        draw();
      })
      .catch(async () => {
        const { land } = await import("../data/earth");
        if (disposed) return;
        fallback.current = land.map(xyz);
        draw();
      });
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(canvas);
    return () => {
      disposed = true;
      observer.disconnect();
      surface.current = null;
    };
  }, [tone]);
  useEffect(() => {
    if (!visible || !motion) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = watchMotion(
      canvasRef.current!,
      ({ x, travel }) => {
        if (drag.current === null) look.current = x * 0.38 + travel * 0.85;
      },
      true,
    );
    function preference() {
      if (reduce.matches) {
        look.current = 0;
        setMotion(false);
        draw();
      }
    }
    reduce.addEventListener("change", preference);
    let id = 0,
      last = 0;
    function frame(now: number) {
      if (now - last >= 40 && drag.current === null && !document.hidden) {
        yaw.current += Math.min(now - last, 80) * 0.000042;
        draw();
        last = now;
      }
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => {
      stop();
      reduce.removeEventListener("change", preference);
      cancelAnimationFrame(id);
    };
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
          yaw.current += ((e.clientX - drag.current) * 4) / e.currentTarget.clientWidth;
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
      {nodes.map(({ name, icon: Icon, left, top }) => (
        <button
          key={name}
          type="button"
          className="node"
          aria-label={name}
          style={{ left, top }}
          onClick={() => onSearch(name)}
        >
          <Icon aria-hidden="true" />
        </button>
      ))}
      <div className="controls">
        <button
          type="button"
          id="pause"
          aria-label={motion ? "Pause globe" : "Play globe"}
          onClick={() => setMotion((v) => !v)}
        >
          {motion ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <MoveHorizontal size={16} aria-hidden="true" /> Drag to rotate
      </div>
    </div>
  );
}
