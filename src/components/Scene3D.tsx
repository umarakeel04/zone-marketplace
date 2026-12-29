import { paintDepth, resting, watchMotion } from "./pageMotion";
import { useEffect, useRef } from "react";
import type { Sector } from "../data/sectors";
import type { StoryIndex } from "../data/stories";
import type { createScene } from "./createScene";
import scene0 from "../assets/scene0.png";
import scene1 from "../assets/scene1.png";
import scene2 from "../assets/scene2.png";

const images = [scene0, scene1, scene2];
const names = [
  "Marketplace storefront",
  "Sample vendor identity card",
  "Customer shopping bag and parcel",
];

export type RotationRequest = { angle: number };
type Props = {
  paused: boolean;
  palette: Sector;
  index: StoryIndex;
  rotation: RotationRequest;
  onReady: (ready: boolean) => void;
};

export default function Scene3D({ index, rotation, onReady, palette, paused }: Props) {
  const pose = useRef(resting);
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createScene> | null>(null);
  const yaw = useRef(rotation.angle),
    drag = useRef<number | null>(null);
  useEffect(() => {
    const el = host.current!;
    if (paused) return;
    return watchMotion(el, (next) => {
      if (drag.current !== null) return;
      pose.current = next;
      if (scene.current) scene.current.draw(yaw.current, next);
      else paintDepth(el, next);
    });
  }, [paused]);

  useEffect(() => {
    yaw.current = rotation.angle;
    scene.current?.draw(yaw.current, pose.current);
  }, [rotation]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let current: ReturnType<typeof createScene> | null = null;
    const onLoss = (event: Event) => {
      event.preventDefault();
      // Stop rendering and expose the already-loaded PNG fallback.
      current?.canvas.remove();
      scene.current = null;
      paintDepth(el, pose.current);
      onReady(false);
    };
    async function mount() {
      let instance: ReturnType<typeof createScene> | null = null;
      try {
        const { createScene } = await import("./createScene");
        if (disposed) return;
        // The renderer requests WebGL 2 and throws if it is unavailable.
        instance = createScene(index, palette.colour, palette.light);
        if (disposed) {
          instance.dispose();
          return;
        }
        instance.draw(yaw.current, pose.current);
        instance.canvas.setAttribute("aria-hidden", "true");
        instance.canvas.addEventListener("webglcontextlost", onLoss);
        el!.append(instance.canvas);
        current = instance;
        scene.current = instance;
        onReady(true);
      } catch {
        instance?.dispose();
        // A browser with no WebGL support retains the equivalent static scene.
        if (!disposed) onReady(false);
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void mount();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    return () => {
      disposed = true;
      observer.disconnect();
      if (current) {
        current.canvas.removeEventListener("webglcontextlost", onLoss);
        current.canvas.remove();
        current.dispose();
      }
      scene.current = null;
    };
  }, [index, onReady, palette]);

  function draw() {
    scene.current?.draw(yaw.current, pose.current);
  }
  return (
    <div
      className="object"
      ref={host}
      tabIndex={0}
      role="group"
      aria-label={names[index] + ". Drag or use arrow keys to rotate when 3D is available."}
      onPointerDown={(e) => {
        if (!scene.current) return;
        drag.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (drag.current === null || !scene.current) return;
        yaw.current += ((e.clientX - drag.current) * 5) / e.currentTarget.clientWidth;
        drag.current = e.clientX;
        draw();
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
      onKeyDown={(e) => {
        if (scene.current && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.preventDefault();
          yaw.current += e.key === "ArrowLeft" ? -0.3 : 0.3;
          draw();
        }
      }}
      onDoubleClick={() => {
        yaw.current = 0;
        draw();
      }}
    >
      <img src={images[index].src} loading="lazy" alt="" />
    </div>
  );
}
