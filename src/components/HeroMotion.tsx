import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Keep the decorative film separate from the interactive search and navigation.
export default function HeroMotion() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(max-width: 640px)");
    const change = () => setPaused(pref.matches || phone.matches);
    change();
    phone.addEventListener("change", change);
    pref.addEventListener("change", change);
    return () => {
      pref.removeEventListener("change", change);
      phone.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    const node = video.current!;
    let visible = false;
    let cancelled = false;
    const update = () => {
      if (!visible || document.hidden || paused) {
        node.pause();
        return;
      }
      // Use the first eight SHA-256 digits to invalidate older cached encodes.
      if (!node.hasAttribute("src")) node.src = "/v3/hero.mp4?v=cb2e6385";
      void node.play().catch((error) => {
        if (!cancelled && error.name !== "AbortError") setPaused(true);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelled = true;
      node.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused]);
  return (
    <>
      <picture className="hero-poster" aria-hidden="true">
        <source media="(max-width: 640px)" srcSet="/v3/hero-phone.webp" />
        <img src="/v3/hero.webp" alt="" fetchPriority="high" />
      </picture>
      <video className="hero-film" ref={video} aria-hidden="true" muted playsInline loop
        preload="none" onPlaying={event => { event.currentTarget.dataset.playing = "true"; }} />
      <button className="motion-toggle" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play background animation" : "Pause background animation"}>
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </>
  );
}
