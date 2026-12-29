import { paintDepth, resting, watchMotion } from "./pageMotion";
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
  const pose = useRef(resting);
  const redraw = useRef<(() => void) | undefined>(undefined);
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

  useLayoutEffect(() => {
    const art = canvas.current!.parentElement!;
    const title = art.closest(".hero")!.querySelector("h1")!;
    const stop = watchMotion(
      art,
      (next) => {
        pose.current = next;
        redraw.current?.();
        paintDepth(art, next);
        paintDepth(title, next);
      },
      true,
    );
    return () => {
      stop();
      paintDepth(title, resting);
    };
  }, []);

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
    const paint = () => {
      try {
        return studio.draw(sector, (angle * Math.PI) / 180, frame, pose.current);
      } catch {
        return false;
      }
    };
    setRendered(paint() ? sector : undefined);
    // A scene change already paints each frame. Otherwise update the meshes
    // directly without committing the search form or carousel through React.
    if (!frame)
      redraw.current = () => {
        if (!paint()) setRendered(undefined);
      };
    return () => {
      redraw.current = undefined;
    };
  }, [studio, sector, loaded, angle, size, visible, frame]);

  return { canvas, ready: rendered === sector && !!studio, ...motion };
}
