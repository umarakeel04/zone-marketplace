import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

const navLinks = [
  ["Home", "https://idzone.in/"],
  ["About", "https://idzone.in/about"],
  ["Shop Now", "https://idzone.in/shop-now"],
  ["ZONE QR", "https://qr.idzone.in/"],
  ["ZONE Market Place", "#market"],
  ["ZONE Business Suite", "https://idzone.in/zonebusinesssuite"],
  ["Careers", "https://idzone.in/careers"],
  ["Contact", "https://idzone.in/contact"],
] as const;

export default function Navbar() {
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
      <a href="https://idzone.in/" aria-label="IDZONE Home">
        <strong className="word">
          <i />
          IDZONE
        </strong>
      </a>
      <nav id="main-navigation" className={open ? "open" : ""} aria-label="Main navigation">
        {navLinks.map(([label, href]) => (
          <a
            key={label}
            href={href}
            aria-current={href === "#market" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="cta" href="https://idzone.in/shop-now#shop-products">
        Buy Now
      </a>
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
