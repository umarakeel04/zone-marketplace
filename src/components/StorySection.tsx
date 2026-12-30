import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import {
  BadgeCheck,
  Search,
  Phone,
  ChartNoAxesCombined,
  ShieldCheck,
  Users,
  Eye,
  Settings,
  Store,
  MessagesSquare,
  ListFilter,
  Handshake,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { StoryData, Feature } from "../data/stories";
import type { Sector } from "../data/sectors";
import Scene3D from "./Scene3D";

const icons: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  search: Search,
  phone: Phone,
  "chart-no-axes-combined": ChartNoAxesCombined,
  "shield-check": ShieldCheck,
  users: Users,
  eye: Eye,
  settings: Settings,
  store: Store,
  "messages-square": MessagesSquare,
  "list-filter": ListFilter,
  handshake: Handshake,
};
const paths = [
  [
    "M62 66 Q133 -5 250 150",
    "M438 66 Q367 -5 250 150",
    "M62 234 Q133 305 250 150",
    "M438 234 Q367 305 250 150",
  ],
  ["M62 66H140V120H250", "M438 66H360V120H250", "M62 234H140V180H250", "M438 234H360V180H250"],
  [
    "M62 66 C150 66 92 217 250 150",
    "M438 66 C350 66 408 217 250 150",
    "M62 234 C150 234 92 83 250 150",
    "M438 234 C350 234 408 83 250 150",
  ],
];

function FeatureIcon({ feature }: { feature: Feature }) {
  const Icon = icons[feature.icon] ?? BadgeCheck;
  return <Icon aria-hidden="true" />;
}
function tilt(e: PointerEvent<HTMLDivElement>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || e.pointerType === "touch") return;
  const el = e.currentTarget,
    rect = el.getBoundingClientRect();
  el.style.transform =
    "perspective(600px) rotateY(" +
    ((e.clientX - rect.left) / rect.width - 0.5) * 10 +
    "deg) rotateX(" +
    (0.5 - (e.clientY - rect.top) / rect.height) * 10 +
    "deg)";
}

export default function StorySection({ story, palette }: { story: StoryData; palette: Sector }) {
  const [selected, setSelected] = useState(-1);
  const [hovered, setHovered] = useState(-1);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [rotation, setRotation] = useState({ angle: 0 });
  const section = useRef<HTMLElement>(null),
    visual = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const active = hovered >= 0 ? hovered : selected;
  const { index, features } = story;

  useEffect(() => {
    const el = visual.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = section.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      for (const [order, { target, isIntersecting }] of entries.entries()) {
        if (!isIntersecting) continue;
        const card = target.classList.contains("feature");
        const angle = index === 1 ? -28 : 28;
        target.animate(
          card ? [
            { opacity: 0, transform: `perspective(850px) translateY(26px) rotateY(${angle}deg)` },
            { opacity: 1, transform: `perspective(850px) rotateY(${-angle / 9}deg)`, offset: 0.72 },
            { opacity: 1, transform: "none" },
          ] : [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 640, easing: "ease-out", fill: "backwards",
            delay: card ? order * 75 : 0 },
        );
        obs.unobserve(target);
      }
    });
    el.querySelectorAll(".intro,.feature").forEach((item) => obs.observe(item));
    return () => obs.disconnect();
  }, [index]);
  function select(i: number) {
    const next = selected === i ? -1 : i;
    setSelected(next);
    setRotation({ angle: next === -1 ? 0 : [-0.34, 0.26, -0.19, 0.43][i] });
    const card = cards.current[i];
    if (next >= 0 && card && card.getBoundingClientRect().bottom > innerHeight)
      card.scrollIntoView({ block: "center" });
  }

  return (
    <section className="story" id={String(index)} ref={section}>
      <div className="intro">
        <div>
          <small>{story.tag}</small>
          <h2>{story.title}</h2>
          <p>{story.description}</p>
        </div>
        <div
          ref={visual}
          className={"visual visual" + index + (paused ? " still" : "") + (!visible ? " offscreen" : "")}
        >
          <div className="stage">
            <svg className="wires" viewBox="0 0 500 300" aria-hidden="true">
              {paths[index].map((d, i) => (
                <g key={d} className={i === active ? "lit" : ""}>
                  <path d={d} />
                  <path className="signal" pathLength={100} d={d} />
                </g>
              ))}
            </svg>
            <svg className="orbits" viewBox="0 0 500 300" aria-hidden="true">
              <ellipse cx="250" cy="222" rx="142" ry="39" />
              <ellipse cx="250" cy="216" rx="114" ry="30" />
              <ellipse className="orbit-tracer" pathLength="100" cx="250" cy="222" rx="142" ry="39" />
              <ellipse className="orbit-tracer" pathLength="100" cx="250" cy="216" rx="114" ry="30" />
            </svg>
            <Scene3D
              paused={paused}
              palette={palette}
              index={index}
              rotation={rotation}
              onReady={setReady}
            />
            {features.map((feature, i) => (
              <button
                key={feature.title}
                type="button"
                className={"port" + (i === active ? " lit" : "")}
                aria-label={feature.title}
                aria-pressed={i === selected}
                aria-controls={"feature-" + index + "-" + i}
                onClick={() => select(i)}
                onPointerEnter={() => setHovered(i)}
                onPointerLeave={() => setHovered(-1)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(-1)}
              >
                <FeatureIcon feature={feature} />
              </button>
            ))}
          </div>
          <div className="legend">
            <button
              type="button"
              className="freeze"
              aria-label={(paused ? "Play" : "Pause") + " network animation"}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
            <span>
              {selected >= 0 ? features[selected].title : ready ? "Drag to rotate" : "Select a feature"}
            </span>
            <button
              type="button"
              className="reset"
              aria-label="Reset rotation"
              onClick={() => setRotation({ angle: 0 })}
            >
              <RotateCcw size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div className="features">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            ref={(el) => {
              cards.current[i] = el;
            }}
            id={"feature-" + index + "-" + i}
            className={"feature" + (i === active ? " lit" : "")}
            onPointerEnter={() => setHovered(i)}
            onPointerMove={tilt}
            onPointerLeave={(e) => {
              setHovered(-1);
              e.currentTarget.style.transform = "";
            }}
          >
            <FeatureIcon feature={feature} />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
