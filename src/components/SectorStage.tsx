import { useRef, useState } from "react";
import { useWindowStudio } from "./useWindowStudio";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, Rotate3D } from "lucide-react";
import type { DirectoryCategory } from "../data/marketplace";
import { sectors } from "../data/sectors";
import "../styles/window.css";

type Props = {
  scene: number;
  onScene: (index: number) => void;
  onCategory: (category: DirectoryCategory) => void;
};

export default function SectorStage({ scene, onScene, onCategory }: Props) {
  const sector = sectors[scene];
  const { poster } = sector;
  const [angle, setAngle] = useState(0);
  const [missingPoster, setMissingPoster] = useState<string>();
  const {
    canvas,
    ready,
    stage,
    frame,
    step: requestStep,
    failed,
  } = useWindowStudio(scene, onScene, angle);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const turn = (degrees: number) => setAngle(Math.min(15, Math.max(-10, Math.round(degrees))));
  function step(direction: number) {
    setAngle(0);
    void requestStep(direction);
  }
  return (
    <section
      ref={stage}
      className="sector"
      data-moving={!!frame}
      aria-label="The ZONE Window"
      aria-roledescription="carousel"
    >
      <div
        className="window-art"
        onTouchStart={(e) => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > 1.7 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
        }}
      >
        <svg
          viewBox="0 0 600 214"
          className="window-word"
          style={
            frame
              ? {
                  opacity: 0.52 * frame.word,
                  transform: "translateX(" + frame.side * (1 - frame.word) * 5 + "%)",
                }
              : undefined
          }
          aria-hidden="true"
          focusable="false"
        >
          <text x="300" y="201" textAnchor="middle" textLength="574" lengthAdjust="spacingAndGlyphs">
            {sector.word}
          </text>
        </svg>
        <picture
          className="window-product"
          style={{
            opacity: ready || missingPoster === sector.word ? 0 : (frame?.aperture ?? 1),
            transform: frame
              ? "scaleX(" +
                (0.12 + 0.88 * frame.aperture) +
                ") scale(" +
                (1 - 0.08 * frame.distance) +
                ")"
              : undefined,
          }}
        >
          <source media="(max-width: 600px)" srcSet={poster.small} />
          <img
            width="1280"
            height="1280"
            style={{ objectPosition: poster.anchor }}
            src={poster.large}
            alt={sector.description}
            fetchPriority="high"
            onError={() => setMissingPoster(sector.word)}
            onLoad={() => setMissingPoster(undefined)}
          />
        </picture>
        {!ready && missingPoster === sector.word && (
          <span className="window-description">{sector.category}</span>
        )}
        <canvas
          className="window-product"
          ref={canvas}
          data-ready={ready}
          tabIndex={ready ? 0 : -1}
          role="slider"
          aria-hidden={!ready}
          aria-label="Turn the silver ring"
          aria-description="Drag or press left and right arrows to turn. Home resets the view."
          aria-valuemin={-10}
          aria-valuemax={15}
          aria-valuenow={angle}
          aria-valuetext={angle + " degrees"}
          onPointerDown={(e) => {
            if (frame || !e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, angle };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!e.isPrimary || !drag.current) return;
            if (frame || (e.pointerType === "touch" && Math.abs(e.clientX - drag.current.x) > 48))
              return;
            turn(drag.current.angle + ((e.clientX - drag.current.x) * 45) / e.currentTarget.clientWidth);
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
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
        {ready &&
          !frame &&
          (angle === 0 ? (
            <span className="window-hint" aria-hidden="true">
              <Rotate3D size={16} /> Drag to turn
            </span>
          ) : (
            <button
              type="button"
              className="window-hint"
              aria-label="Reset view"
              onClick={() => {
                turn(0);
                canvas.current?.focus({ preventScroll: true });
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
          ))}
      </div>
      <div className="window-controls">
        <div
          className="window-caption"
          style={
            frame
              ? { opacity: frame.caption, transform: "translateY(" + (1 - frame.caption) * 6 + "px)" }
              : undefined
          }
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="window-index">
            <strong>{String(scene + 1).padStart(2, "0")}</strong> /{" "}
            {String(sectors.length).padStart(2, "0")}
          </span>
          <button type="button" className="window-action" onClick={() => onCategory(sector.category)}>
            {sector.action} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="window-arrows">
          <button type="button" aria-label="Previous" onClick={() => step(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      {failed && (
        <span className="window-error" role="alert">
          Preview unavailable. Try again.
        </span>
      )}
    </section>
  );
}
