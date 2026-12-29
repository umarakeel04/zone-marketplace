import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, MoveHorizontal } from "lucide-react";
import { useWindowStudio } from "./useWindowStudio";
import type { DirectoryCategory } from "../data/marketplace";
import { sectors } from "../data/sectors";

type Props = {
  scene: number;
  onScene: (index: number) => void;
  onCategory: (category: DirectoryCategory) => void;
};

export default function SectorStage({ scene, onScene, onCategory }: Props) {
  const sector = sectors[scene];
  const [angle, setAngle] = useState(0);
  const [missingPoster, setMissingPoster] = useState("");
  const {
    canvas,
    ready,
    stage,
    frame,
    step: requestStep,
    failed,
  } = useWindowStudio(scene, onScene, angle);
  const handle = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; angle: number; id: number } | null>(null);
  const turn = (value: number) => setAngle(Math.min(15, Math.max(-10, Math.round(value))));
  function step(direction: number) {
    drag.current = null;
    turn(0);
    void requestStep(direction);
  }
  const { poster } = sector;
  const showPoster = !ready && missingPoster !== sector.word;
  return (
    <section
      ref={stage}
      className="sector"
      aria-label="Featured categories"
      aria-roledescription="carousel"
      data-moving={!!frame}
    >
      <div
        className="window-art"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, angle, id: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const origin = drag.current;
          if (!ready || !origin || origin.id !== e.pointerId || frame) return;
          const dx = e.clientX - origin.x;
          if (e.pointerType === "touch" && Math.abs(dx) > 44) return;
          turn(origin.angle + (dx * 58) / (handle.current?.clientWidth || 320));
        }}
        onPointerUp={(e) => {
          const origin = drag.current;
          if (!origin || origin.id !== e.pointerId) return;
          const dx = e.clientX - origin.x,
            dy = e.clientY - origin.y;
          if (
            (e.pointerType === "touch" || !ready) &&
            Math.abs(dx) > 48 &&
            Math.abs(dx) > 1.7 * Math.abs(dy)
          )
            step(dx < 0 ? 1 : -1);
          drag.current = null;
        }}
        onLostPointerCapture={(e) => {
          if (drag.current?.id === e.pointerId) drag.current = null;
        }}
      >
        <div
          className="still-life"
          style={{
            opacity: showPoster ? (frame?.presence ?? 1) : 0,
            transform: frame
              ? `translateX(${frame.side * frame.distance * 12}%) scale(${1 - 0.12 * frame.distance})`
              : undefined,
          }}
        >
          <picture className="subject subject-0">
            <source media="(max-width:600px)" srcSet={poster.small} />
            <img
              src={poster.large}
              width="1280"
              height="1280"
              fetchPriority="high"
              alt={sector.description}
              onLoad={() => setMissingPoster("")}
              onError={() => setMissingPoster(sector.word)}
            />
          </picture>
          {sector.objects.slice(1).map((src, i) => (
            <span
              key={src}
              aria-hidden="true"
              className={`subject subject-${i + 1}`}
              style={{ backgroundImage: `url("${src}")` }}
            />
          ))}
        </div>
        <canvas ref={canvas} className="window-canvas" aria-hidden="true" data-ready={ready} />
        {ready && (
          <div
            ref={handle}
            className="window-handle subject-0"
            role="slider"
            tabIndex={0}
            aria-label="Turn featured products"
            aria-description="Drag or press left and right arrows to turn. Home resets the view."
            aria-valuemin={-10}
            aria-valuemax={15}
            aria-valuenow={angle}
            aria-valuetext={angle + " degrees"}
            onKeyDown={(e) => {
              if (frame) return;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") turn(angle + 5);
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") turn(angle - 5);
              else if (e.key === "Home" || e.key === "0") turn(0);
              else if (e.key === "End") turn(15);
              else return;
              e.preventDefault();
            }}
          />
        )}
      </div>
      <div className="window-controls">
        <div className="window-arrows">
          <button type="button" aria-label="Previous" onClick={() => step(-1)}>
            <ArrowLeft size={21} />
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)}>
            <ArrowRight size={21} />
          </button>
        </div>
        <div className="window-caption" aria-live="polite" aria-atomic="true">
          <div className="window-meta">
            <span className="window-index">
              0{scene + 1} / 0{sectors.length}
            </span>
            <span className="window-word" style={{ opacity: frame?.word }}>
              {sector.word}
            </span>
          </div>
          <button
            type="button"
            className="window-action"
            onClick={() => onCategory(sector.category)}
            style={
              frame
                ? { opacity: frame.caption, transform: `translateY(${(1 - frame.caption) * 5}px)` }
                : undefined
            }
          >
            {sector.action} <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      {ready &&
        !frame &&
        (angle === 0 ? (
          <span className="window-hint" aria-hidden="true">
            <MoveHorizontal size={16} /> Drag to turn
          </span>
        ) : (
          <button
            type="button"
            className="window-hint"
            aria-label="Reset view"
            onClick={() => {
              turn(0);
              handle.current?.focus({ preventScroll: true });
            }}
          >
            <RotateCcw size={15} /> Reset
          </button>
        ))}
      {failed && (
        <span className="window-error" role="alert">
          Preview unavailable. Try again.
        </span>
      )}
    </section>
  );
}
