import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowDown, ArrowLeft, ArrowRight, MoveHorizontal, RotateCcw } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WindowBackdrop } from "./WindowBackdrop";
import { sectors } from "../data/sectors";
import { listings } from "../data/marketplace";
import { paintDepth, watchMotion } from "./pageMotion";

gsap.registerPlugin(ScrollTrigger);

function poster(index: number) {
  const sector = sectors[index];
  return (
    matchMedia("(max-width: 600px)").matches && sector.small ? sector.small : sector.layers[0][0]
  ).src;
}

type Props = {
  scene: number;
  onScene: (index: number) => void;
  children: ReactNode;
  city: string;
};

export default function SectorStage({ scene, onScene, children, city }: Props) {
  const stage = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; angle: number; id: number } | null>(null);
  const [angle, setAngle] = useState(0);
  const [failed, setFailed] = useState(false);
  const [spin, setSpin] = useState<"idle" | "loading" | "playing">("idle");
  const [previous, setPrevious] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(() => new Set([scene]));
  const playTurn = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    let cancelled = false;
    void video.play().catch(() => {
      if (!cancelled && video.isConnected) {
        setSpin("idle");
        setFailed(true);
      }
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, []);
  const requested = useRef(scene);
  const pending = useRef<HTMLImageElement | null>(null);
  const turn = (n: number) => setAngle(Math.min(15, Math.max(-10, Math.round(n))));
  const moving = previous !== null;

  useEffect(() => {
    const root = stage.current!;
    const artwork = art.current!;
    const copy = root.querySelector<HTMLElement>(".copy")!;
    const resize = new ResizeObserver(() => {
      root.style.setProperty("--content-size", copy.offsetHeight + "px");
    });
    resize.observe(copy);
    const stop = watchMotion(artwork, (pose) => paintDepth(artwork, pose), true);
    // Scroll never selects a scene or seeks a video. Stop work when the hero leaves view.
    const visibility = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onToggle({ isActive }) {
        root.toggleAttribute("data-offscreen", !isActive);
        if (!isActive) setSpin("idle");
      },
    });
    root.dataset.ready = "true";
    return () => {
      pending.current = null;
      visibility.kill();
      stop();
      resize.disconnect();
    };
  }, []);

  // Animate only the two selected worlds, even when jumping from first to last.
  useLayoutEffect(() => {
    if (previous === null) return;
    const worlds = art.current!.querySelectorAll<HTMLElement>(".world");
    const incoming = worlds[scene];
    const outgoing = worlds[previous];
    const direction =
      (scene - previous + sectors.length) % sectors.length <= sectors.length / 2 ? 1 : -1;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setPrevious(null);
    const transition = gsap.timeline({
      defaults: { duration: 0.46, ease: "power2.inOut" },
      onComplete: finish,
    });
    transition
      .fromTo(
        incoming,
        {
          zIndex: 1,
          "--offset": direction,
          "--distance": 1,
          clipPath: `circle(0% at ${direction === 1 ? 100 : 0}% 50%)`,
        },
        {
          "--offset": 0,
          "--distance": 0,
          clipPath: `circle(120% at ${direction === 1 ? 100 : 0}% 50%)`,
        },
      )
      .to(outgoing, { "--offset": -direction, "--distance": 1 }, 0);
    reduced.addEventListener("change", finish);
    return () => {
      reduced.removeEventListener("change", finish);
      transition.revert();
    };
  }, [previous, scene]);

  async function show(index: number) {
    pending.current = null;
    requested.current = index;
    setFailed(false);
    if (index === scene) return;
    const photo = new Image();
    pending.current = photo;
    photo.src = poster(index);
    try {
      await photo.decode();
    } catch {
      if (pending.current === photo) {
        pending.current = null;
        requested.current = scene;
        setFailed(true);
      }
      return;
    }
    if (pending.current !== photo) return;
    pending.current = null;
    setSpin("idle");
    setAngle(0);
    drag.current = null;
    setLoaded((current) => (current.has(index) ? current : new Set(current).add(index)));
    setPrevious(matchMedia("(prefers-reduced-motion: reduce)").matches ? null : scene);
    onScene(index);
  }

  function step(by: number) {
    show((requested.current + by + sectors.length) % sectors.length);
  }

  return (
    <section
      id="window"
      className="sector"
      aria-label="Featured categories"
      aria-roledescription="carousel"
      ref={stage}
      data-moving={moving}
    >
      <div
        className="window-art"
        ref={art}
        style={{ "--angle": angle + "deg" } as CSSProperties}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, angle };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const origin = drag.current;
          if (!origin || e.pointerId !== origin.id || moving || e.pointerType === "touch") return;
          turn(origin.angle + ((e.clientX - origin.x) * 58) / (handle.current?.clientWidth || 320));
        }}
        onPointerUp={(e) => {
          const origin = drag.current;
          if (!origin || origin.id !== e.pointerId) return;
          const dx = e.clientX - origin.x;
          if (
            e.pointerType === "touch" &&
            Math.abs(dx) > Math.max(48, 1.7 * Math.abs(e.clientY - origin.y))
          ) {
            step(dx < 0 ? 1 : -1);
          }
          drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        {sectors.map((world, i) => (
          <div
            key={world.word}
            className="world"
            data-current={i === scene}
            hidden={i !== scene && i !== previous}
            aria-hidden="true"
            style={{
              background: `radial-gradient(85% 90% at 57% 50%, ${world.gradient.join(", ")} 92%)`,
            }}
          >
            <div
              className="giant-word"
              style={{ fontSize: `min(${[20.2, 18.8, 28, 23.6, 41][i]}vw, 48svh)` }}
            >
              {world.name}
            </div>
            <div className="world-space">
              <div className="art-frame">
                {(i === scene || i === previous) && <WindowBackdrop theme={world.word} />}
                {world.layers.map(([src, x, y, size, depth, blur = 0, rotation = 0], k) => (
                  <div
                    key={k}
                    className={`subject subject-${k}`}
                    style={
                      {
                        "--x": x,
                        "--y": y,
                        "--size": size,
                        "--depth": depth,
                        "--blur": blur + "px",
                        "--rotation": rotation + "deg",
                      } as CSSProperties
                    }
                  >
                    {k === 0 && i === scene && spin !== "idle" && (
                      <video
                        muted
                        playsInline
                        src={`/turns/${world.word.toLowerCase()}.webm`}
                        hidden={spin !== "playing"}
                        ref={playTurn}
                        onPlaying={() => setSpin("playing")}
                        onEnded={() => setSpin("idle")}
                        onError={() => {
                          setSpin("idle");
                          setFailed(true);
                        }}
                      />
                    )}
                    {loaded.has(i) && (
                      <picture>
                        {!k && world.small && (
                          <source media="(max-width: 600px)" srcSet={world.small.src} />
                        )}
                        <img
                          src={src.src}
                          alt={k ? "" : world.description}
                          fetchPriority={k ? "auto" : "high"}
                          draggable="false"
                          onError={() => {
                            if (!k && i === scene) setFailed(true);
                          }}
                        />
                      </picture>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div
          ref={handle}
          tabIndex={0}
          role="slider"
          className="window-handle"
          aria-label="Turn featured products"
          aria-description={
            sectors[scene].description + " Drag or use arrow keys to turn. Home resets the view."
          }
          aria-valuemin={-10}
          aria-valuemax={15}
          aria-valuenow={angle}
          aria-valuetext={angle + " degrees"}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") turn(angle + 5);
            else if (e.key === "ArrowLeft" || e.key === "ArrowDown") turn(angle - 5);
            else if (e.key === "Home" || e.key === "0") turn(0);
            else if (e.key === "End") turn(15);
            else return;
            e.preventDefault();
          }}
        />
      </div>
      {children}
      <div className="picker" role="group" aria-label="Preview a category">
        {sectors.map((world, i) => {
          const count = listings.filter(
            (l) => l.category === world.category && (!city || l.city === city),
          ).length;
          return (
            <button
              key={world.word}
              type="button"
              aria-current={i === scene}
              aria-label={`${world.name}, ${count} listings`}
              onClick={() => show(i)}
            >
              <img src={world.thumb.src} alt="" width="52" height="52" />
              <span>
                {world.name}
                <span>{count} listings</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="window-arrows">
        <button type="button" aria-label="Previous" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <span className="window-word">{sectors[scene].word}</span>
          <span className="window-index">
            0{scene + 1} / 0{sectors.length}
          </span>
        </div>
        <button type="button" aria-label="Next" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
      <a href="#categories" className="scroll-hint">
        <ArrowDown size={16} /> Scroll to categories
      </a>
      <div className="window-tools">
        <button
          className="window-spin"
          type="button"
          aria-label={spin === "idle" ? "Play 360° view" : "Stop 360° view"}
          onClick={() => {
            setFailed(false);
            setAngle(0);
            setSpin(spin === "idle" ? "loading" : "idle");
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {spin === "idle" ? "360°" : "Stop"}
        </button>
        {angle === 0 ? (
          <span className="window-hint">
            <MoveHorizontal size={16} />
            Drag to turn
          </span>
        ) : (
          <button
            className="window-hint"
            type="button"
            aria-label="Reset view"
            onClick={() => {
              turn(0);
              handle.current?.focus({ preventScroll: true });
            }}
          >
            <RotateCcw size={16} />
            Reset
          </button>
        )}
      </div>
      {failed && (
        <span className="window-error" role="alert">
          Preview unavailable. Try again.
        </span>
      )}
    </section>
  );
}
