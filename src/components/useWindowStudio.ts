import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Sector } from "../data/sectors";
import { useWindowMotion } from "./useWindowMotion";
import { sectors } from "../data/sectors";
import type { WindowStudio } from "./createWindow";

export function useWindowStudio(scene: number, onScene: (scene: number) => void, angle: number) {
  const sector = sectors[scene];
  const canvas = useRef<HTMLCanvasElement>(null);
  const [studio, setStudio] = useState<WindowStudio>();
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState<Sector>();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [travel, setTravel] = useState(0);
  const motion = useWindowMotion(scene, onScene, studio, visible);
  const { frame } = motion;

  useEffect(() => {
    const node = canvas.current!;
    let onScreen = false;
    let stopped = false;
    let started = false;
    let instance: WindowStudio | undefined;
    function update() {
      const active = onScreen && !document.hidden;
      setVisible(active);
      if (!active || started) return;
      started = true;
      void import("./createWindow")
        .then(({ createWindow }) => {
          if (stopped) return;
          instance = createWindow(node);
          setStudio(instance);
        })
        .catch(() => setRendered(undefined));
    }
    function lost(event: Event) {
      event.preventDefault();
      setStudio(undefined);
      setRendered(undefined);
    }
    function restored() {
      if (instance) setStudio(instance);
    }
    const viewport = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    viewport.observe(node);
    resize.observe(node);
    document.addEventListener("visibilitychange", update);
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", restored);
    return () => {
      stopped = true;
      viewport.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", restored);
      instance?.dispose();
    };
  }, []);

  useEffect(() => {
    if (!visible || !studio) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    function sync() {
      raf = 0;
      setTravel(reduce.matches ? 0 : Math.min(1, scrollY / Math.max(1, innerHeight)));
    }
    function scroll() {
      if (!raf && !reduce.matches) raf = requestAnimationFrame(sync);
    }
    sync();
    window.addEventListener("scroll", scroll, { passive: true });
    reduce.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
      reduce.removeEventListener("change", sync);
    };
  }, [visible, studio]);

  const [loaded, setLoaded] = useState<Sector>();
  useLayoutEffect(() => {
    if (!studio || !visible || studio.has(sector)) return;
    let cancelled = false;
    studio
      .prepare(sector)
      .then(() => {
        if (!cancelled) setLoaded(sector);
      })
      .catch(() => {
        if (!cancelled) setRendered(undefined);
      });
    return () => {
      cancelled = true;
    };
  }, [studio, visible, sector]);

  useLayoutEffect(() => {
    if (!visible || !studio || !size.width || !size.height || !studio.has(sector)) return;
    studio.resize();
    try {
      const ok = studio.draw(sector, (angle * Math.PI) / 180, frame, travel);
      setRendered(ok ? sector : undefined);
    } catch {
      setRendered(undefined);
    }
  }, [studio, sector, loaded, angle, size, visible, frame, travel]);

  return { canvas, ready: rendered === sector && !!studio, ...motion };
}
