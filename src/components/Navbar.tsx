import { useEffect, useState } from "react";
import { Bookmark, Menu } from "lucide-react";

const navLinks = [
  ["Discover", "#market"],
  ["Categories", "#categories"],
  ["Listings", "#listings"],
  ["About Marketplace", "#about-marketplace"],
] as const;

export default function Navbar({savedCount, onSaved}: {savedCount: number; onSaved: () => void}) {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame: number | null = null;

    function updateScroll() {
      frame = null;
      const page = document.scrollingElement ?? document.documentElement;
      const maxScroll = page.scrollHeight - page.clientHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, page.scrollTop / maxScroll)) : 0;

      setScrollProgress(progress);
      setScrolled(page.scrollTop > 8);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.documentElement);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
      >
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      <a href="#market" aria-label="ZONE Marketplace home">
        <strong className="word">
          <i />
          <span>ZONE <span className="brand-sub">Marketplace</span></span>
        </strong>
      </a>
      <nav id="main-navigation" className={open ? "open" : ""} aria-label="Main navigation">
        {navLinks.map(([label, href]) => (
          <a
            key={label}
            href={href}
            
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <button className="saved-nav" type="button" onClick={() => { onSaved(); setOpen(false); }}><Bookmark size={18} /> <span>Saved</span><b>{savedCount}</b></button>
      <button
        id="menu"
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen((v) => !v)}
      >
        <Menu />
      </button>
    </header>
  );
}
