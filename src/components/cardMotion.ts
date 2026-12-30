import type { PointerEvent } from "react";

export function tiltCard(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  card.style.setProperty("--turn-x", -y * 14 + "deg");
  card.style.setProperty("--turn-y", x * 17 + "deg");
}

export function resetCard(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--turn-x");
  event.currentTarget.style.removeProperty("--turn-y");
}
