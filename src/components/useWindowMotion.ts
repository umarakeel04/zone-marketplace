import { useLayoutEffect, useRef, useState } from "react";
import { sectors, type Sector } from "../data/sectors";
import type { WindowStudio } from "./createWindow";

const duration = 900;
const swap = 440;
const preferStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function ease(time: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// A single playhead drives the camera, studio light, lettering and caption.
export function frameAt(ms: number, direction: number, from: Sector, to: Sector) {
  const entering = ms >= swap;
  const aperture = entering ? ease(ms, swap, 820) : 1 - ease(ms, 120, swap);
  const caption = entering ? ease(ms, 530, duration) : 1 - ease(ms, 0, 180);
  const word = entering ? ease(ms, 510, 890) : 1 - ease(ms, 0, 230);
  const distance = entering ? 1 - ease(ms, swap, duration) : ease(ms, 0, 180);
  const blend = ease(ms, 180, 650);
  const mix = (a: string, b: string) =>
    "color-mix(in srgb, " + a + " " + (100 - blend * 100) + "%, " + b + ")";
  return {
    aperture,
    caption,
    word,
    distance,
    blend,
    side: entering ? direction : -direction,
    colour: mix(from.colour, to.colour),
    light: mix(from.light, to.light),
    from: from.colour,
    to: to.colour,
  };
}
export type WindowFrame = ReturnType<typeof frameAt>;

type Run = {
  start: number;
  end: number;
  direction: number;
  time: number;
  rate: number;
};

async function prepare(sector: Sector, studio?: WindowStudio) {
  const poster = new Image();
  poster.src = matchMedia("(max-width: 600px)").matches ? sector.poster.small : sector.poster.large;
  // Both representations are useful. Start as soon as either decodes,
  // keeping the previous category intact if both requests fail.
  const assets = [poster.decode()];
  if (studio) assets.push(studio.prepare(sector));
  try {
    await Promise.any(assets);
    return true;
  } catch {
    return false;
  }
}

export function useWindowMotion(
  scene: number,
  onScene: (index: number) => void,
  studio: WindowStudio | undefined,
  visible: boolean,
) {
  const stage = useRef<HTMLElement>(null);
  const request = useRef(0);
  const desired = useRef(scene);
  const active = useRef<Run | null>(null);
  const raf = useRef(0);
  const [frame, setFrame] = useState<WindowFrame>();
  const [failed, setFailed] = useState(false);

  useLayoutEffect(
    () => () => {
      request.current++;
      cancelAnimationFrame(raf.current);
    },
    [],
  );

  useLayoutEffect(() => {
    if (visible || !active.current) return;
    const run = active.current;
    cancelAnimationFrame(raf.current);
    active.current = null;
    onScene(run.rate > 0 ? run.end : run.start);
    setFrame(undefined);
  }, [visible, onScene]);

  useLayoutEffect(() => {
    const hero = stage.current?.closest<HTMLElement>(".hero");
    if (!hero || !frame) return;
    const root = document.documentElement;
    hero.style.setProperty("--blend-base", frame.colour);
    hero.style.setProperty("--blend-key", frame.light);
    root.style.setProperty("--window-header", "color-mix(in srgb, " + frame.colour + " 69%, black)");
    return () => {
      hero.style.removeProperty("--blend-base");
      hero.style.removeProperty("--blend-key");
      root.style.removeProperty("--window-header");
    };
  }, [frame]);

  function play(run: Run) {
    cancelAnimationFrame(raf.current);
    active.current = run;
    let last: number | undefined;
    function tick(now: number) {
      if (active.current !== run) return;
      const previous = run.time;
      run.time += run.rate * (now - (last ?? now));
      last = now;
      if (preferStill() || document.hidden || (run.rate === 1 ? run.time >= duration : run.time <= 0)) {
        active.current = null;
        onScene(run.rate === 1 ? run.end : run.start);
        setFrame(undefined);
        return;
      }
      const crossed =
        run.rate > 0 ? previous < swap && run.time >= swap : previous >= swap && run.time < swap;
      if (crossed) onScene(run.time >= swap ? run.end : run.start);
      setFrame(frameAt(run.time, run.direction, sectors[run.start], sectors[run.end]));
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
  }

  async function step(direction: number) {
    const id = ++request.current;
    const next = (desired.current + direction + sectors.length) % sectors.length;
    desired.current = next;
    setFailed(false);
    const run = active.current;
    if (run && (next === run.start || next === run.end)) {
      play({ ...run, rate: next === run.start ? -1 : 1 });
      return;
    }
    if (run) {
      cancelAnimationFrame(raf.current);
      active.current = null;
      setFrame(undefined);
    }
    if (scene === next) return;
    const ready = await prepare(sectors[next], studio);
    if (id !== request.current) return;
    if (!ready) {
      desired.current = scene;
      setFailed(true);
      return;
    }
    if (preferStill() || document.hidden || !stage.current?.getClientRects().length || !visible) {
      onScene(next);
      return;
    }
    play({ start: scene, end: next, direction, rate: 1, time: 0 });
  }
  return { stage, frame, step, failed };
}
