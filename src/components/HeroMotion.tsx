import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const desktopFilm = "/v3/hero.mp4?v=cb2e6385";
const phoneFilm = "/v3/hero-phone.mp4?v=ed618c7f";

export default function HeroMotion() {
  const video = useRef<HTMLVideoElement>(null);
  const toggle = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const node = video.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(max-width: 640px) and (orientation: portrait)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const allowAutoplay = () => !reduced.matches && !connection?.saveData;
    let automatic = allowAutoplay();
    let enabled = automatic;
    let visible = false;
    let attempt = 0;

    function update() {
      const current = ++attempt;
      if (!visible || document.hidden || !enabled) {
        node.pause();
        return;
      }
      const source = phone.matches ? phoneFilm : desktopFilm;
      if (node.getAttribute("src") !== source) {
        delete node.dataset.playing;
        node.src = source;
      }
      node.muted = true;
      void node.play().catch(() => {
        if (attempt !== current) return;
        enabled = false;
        setPaused(true);
      });
    }

    function applyPreference() {
      const allowed = allowAutoplay();
      if (automatic === allowed) return;
      automatic = allowed;
      enabled = automatic;
      setPaused(!enabled);
      update();
    }

    // Play synchronously inside the tap so it counts as a user gesture on iOS.
    toggle.current = () => {
      enabled = !enabled;
      setPaused(!enabled);
      update();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    phone.addEventListener("change", update);
    reduced.addEventListener("change", applyPreference);
    connection?.addEventListener?.("change", applyPreference);
    document.addEventListener("visibilitychange", update);
    return () => {
      attempt++;
      node.pause();
      observer.disconnect();
      phone.removeEventListener("change", update);
      reduced.removeEventListener("change", applyPreference);
      connection?.removeEventListener?.("change", applyPreference);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <>
      <picture className="hero-poster" aria-hidden="true">
        <source media="(max-width: 640px)" srcSet="/v3/hero-phone.webp" />
        <img src="/v3/hero.webp" alt="" fetchPriority="high" />
      </picture>
      <video className="hero-film" ref={video} aria-hidden="true" muted playsInline loop
        preload="none" onPlaying={event => {
          event.currentTarget.dataset.playing = "true";
          setPaused(false);
        }} />
      <button className="motion-toggle" type="button" onClick={() => toggle.current()}
        aria-label={paused ? "Play background animation" : "Pause background animation"}>
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </>
  );
}
