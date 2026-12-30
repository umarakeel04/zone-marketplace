import { useEffect, useRef } from "react";

export type Painter = (ctx: CanvasRenderingContext2D, time: number) => void;

// Effects use a fixed drawing space. Keep a static frame for reduced motion,
// and stop scheduling work when this section is hidden or outside the viewport.
export function Backdrop({ draw, width, height }: { draw: Painter; width: number; height: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, last = 0;
    function paint(now: number) {
      if (now - last >= 32 || !last) {
        last = now;
        ctx!.clearRect(0, 0, width, height);
        ctx!.save();
        draw(ctx!, reduced.matches ? 1 : now / 1000);
        ctx!.restore();
      }
      if (!reduced.matches) frame = requestAnimationFrame(paint);
    }
    function update() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) paint(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [draw, height, width]);
  return <canvas aria-hidden="true" width={width} height={height} ref={ref} />;
}
