// Coordinates are normalized to [-1, 1]. A section enters at -1, passes
// through zero at the viewport centre, and leaves at +1. The hero starts at 0.
export type Pose = { x: number; y: number; travel: number };
export const resting: Pose = { x: 0, y: 0, travel: 0 };
type Layer = {
  paint: (pose: Pose) => void;
  hero: boolean;
  current: Pose;
};
const layers = new Map<Element, Layer>();
const visible = new Set<Element>();
const reduced = typeof window !== "undefined" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
let pointer: { x: number; y: number } | undefined;
let raf = 0,
  last = 0;

const viewport = typeof window !== "undefined" ? new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!layers.has(entry.target)) continue;
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }
  schedule();
}) : null;

function schedule() {
  if (!raf && visible.size && !document.hidden && !reduced?.matches)
    raf = requestAnimationFrame(render);
}

function clamp(n: number) {
  return Math.max(-1, Math.min(1, n));
}

// Blend a common camera movement with a stronger response near each product.
// Read the stationary parent, never the transformed artwork inside it.
function target(el: Element, hero: boolean): Pose {
  if (hero) {
    // Keep cursor tilt relative to the viewport as the user scrolls past.
    return pointer
      ? {
          x: clamp((2 * pointer.x) / innerWidth - 1),
          y: clamp((2 * pointer.y) / innerHeight - 1),
          travel: 0,
        }
      : resting;
  }
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2,
    cy = rect.top + rect.height / 2;
  const travel = clamp((innerHeight - 2 * cy) / (innerHeight + rect.height));
  if (!pointer) return { x: 0, y: 0, travel };
  const dx = (pointer.x - cx) / Math.max(85, rect.width * 0.5);
  const dy = (pointer.y - cy) / Math.max(85, rect.height * 0.5);
  const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 2);
  return {
    x: clamp(((2 * pointer.x) / innerWidth - 1) * (1 - influence * 0.7) + dx * influence),
    y: clamp(((2 * pointer.y) / innerHeight - 1) * (1 - influence * 0.7) + dy * influence),
    travel,
  };
}

function render(now: number) {
  raf = 0;
  if (document.hidden || reduced?.matches) return;
  const dt = last ? now - last : 16;
  last = now;
  const follow = 1 - Math.exp(-dt / 95);
  const scroll = 1 - Math.exp(-dt / 52);
  let settling = false;
  function ease(a: number, b: number, amount: number) {
    if (Math.abs(a - b) < 0.002) return b;
    settling = true;
    return a + (b - a) * amount;
  }
  const changed: Layer[] = [];
  for (const el of visible) {
    const layer = layers.get(el)!;
    const from = layer.current;
    const to = target(el, layer.hero);
    if (from.x === to.x && from.y === to.y && from.travel === to.travel) continue;
    layer.current = {
      x: ease(from.x, to.x, follow),
      y: ease(from.y, to.y, follow),
      travel: ease(from.travel, to.travel, scroll),
    };
    changed.push(layer);
  }
  // Complete all layout reads before writing styles or issuing WebGL draws.
  for (const layer of changed) layer.paint(layer.current);
  if (settling) schedule();
  else last = 0;
}

function move(e: PointerEvent) {
  if (!e.isPrimary || e.pointerType === "touch" || e.buttons) return;
  pointer = { x: e.clientX, y: e.clientY };
  schedule();
}
function leave() {
  pointer = undefined;
  schedule();
}
function reset() {
  cancelAnimationFrame(raf);
  raf = last = 0;
  // A preference change can be delivered after the first new pointer event.
  // Keep that location when resuming, but drop it when the tab goes away.
  if (document.hidden || !layers.size) pointer = undefined;
  if (reduced?.matches) {
    for (const layer of layers.values()) {
      layer.current = resting;
      layer.paint(resting);
    }
  } else schedule();
}

export function watchMotion(el: HTMLElement, paint: Layer["paint"], hero = false) {
  if (!layers.size) {
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule);
    reduced?.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
  }
  layers.set(el, { paint, hero, current: resting });
  viewport?.observe(el);
  return () => {
    viewport?.unobserve(el);
    layers.delete(el);
    visible.delete(el);
    if (layers.size) return;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("blur", leave);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    reduced?.removeEventListener("change", reset);
    document.removeEventListener("visibilitychange", reset);
    reset();
  };
}

export function paintDepth(el: HTMLElement, pose: Pose) {
  el.style.setProperty("--look-x", pose.x.toFixed(4));
  el.style.setProperty("--look-y", pose.y.toFixed(4));
  el.style.setProperty("--travel", pose.travel.toFixed(4));
}

// React 19 runs this cleanup when filtering removes a card or changes pages.
export function depthRef(el: HTMLElement | null) {
  if (el) return watchMotion(el, (pose) => paintDepth(el, pose));
}
