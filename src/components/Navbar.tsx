import { useEffect, useRef, useState } from "react";
import { Bookmark, Menu, X } from "lucide-react";

const navLinks = [
  ["Discover", "#market"],
  ["Categories", "#categories"],
  ["Listings", "#listings"],
  ["Suppliers", "#requirements"],
  ["ZONE Window", "#window"],
  ["Local picks", "#local-picks"],
  ["About Marketplace", "#0"],
  ["Vendors", "#1"],
  ["Customers", "#2"],
] as const;

export default function Navbar({
  savedCount,
  onHistory,
  onSaved,
  onNavigateHome,
}: {
  savedCount: number;
  onHistory: () => void;
  onSaved: () => void;
  onNavigateHome?: (hash?: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const extraLinks = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState("#market");
  const progressBar = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const [dockHidden, setDockHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(!onNavigateHome);

  useEffect(() => {
    if (!open) return;
    extraLinks.current?.querySelector("a")?.focus({ preventScroll: true });
    function closeOutside(event: Event) {
      const target = event.target as Node;
      if (!extraLinks.current?.closest("nav")?.contains(target) && !toggle.current?.contains(target)) setOpen(false);
    }
    const wide = matchMedia("(min-width: 1200px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  useEffect(() => {
    let frame: number | null = null;
    let anchor = 0;
    let movingDown = false;

    function updateScroll() {
      frame = null;
      const page = document.scrollingElement ?? document.documentElement;
      const maxScroll = page.scrollHeight - page.clientHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, page.scrollTop / maxScroll)) : 0;

      // Ignore small trackpad movements and overscroll at either end.
      const top = Math.max(0, Math.min(page.scrollTop, maxScroll));
      if (top <= 16 || Math.abs(top - anchor) >= 12) {
        movingDown = top > 16 && top > anchor;
        anchor = top;
      }
      setScrolled(top > 8);
      setOverHero(["market", "categories", "3"].some(id => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= 48 && rect.bottom >= 68;
      }));
      // Use document order, independent of the order of the navigation links.
      const line = Math.min(innerHeight * 0.35, 200);
      let closest = -Infinity;
      let hash = "";
      for (const [, href] of navLinks) {
        const top = document.getElementById(href.slice(1))?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > closest) {
          closest = top;
          hash = href;
        }
      }
      setCurrent(hash);

      const inShowcase = ["#market", "#window", "#categories", "#local-picks"].includes(hash);
      // Use the resting dock bounds even while it slides away to avoid flicker.
      let coversControls = false;
      if (innerWidth < 900 && dock.current) {
        const bottom = innerHeight - parseFloat(getComputedStyle(dock.current).bottom);
        const top = bottom - dock.current.offsetHeight;
        const controls = document.querySelectorAll(
          "#window .picker, #window .window-action, .requirement-actions, .requirement-match-bottom, " +
          ".picks-grid .pick-bookmark, .picks-grid .pick-name, .picks-grid .branch-actions"
        );
        coversControls = Array.from(controls).some(control => {
          const rect = control.getBoundingClientRect();
          return rect.bottom > top - 6 && rect.top < bottom + 6;
        });
      }
      setDockHidden(coversControls || (!inShowcase && movingDown));
      // Paint the continuous progress indicator without rendering the entire menu each frame.
      const bar = progressBar.current;
      if (bar) {
        bar.style.setProperty("--progress", String(progress));
        bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
      }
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

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    if (onNavigateHome) {
      event.preventDefault();
      onNavigateHome(href);
    }
  }

  function link([label, href]: typeof navLinks[number]) {
    return (
      <a key={href} href={href} aria-current={(current === href ||
        (current === "#window" && href === "#market") || (current === "#local-picks" && href === "#listings")) ? "location" : undefined}
        onClick={(event) => handleNavClick(event, href)}>
        {label}
      </a>
    );
  }

  return (
    <header
      data-hero={overHero}
      className={scrolled ? "site-header is-scrolled" : "site-header"}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        ref={progressBar}
      >
        <div
          className="scroll-progress-fill"
          style={{ transform: "scaleX(var(--progress, 0))" }}
        />
      </div>
      <a href="#market" aria-label="ZONE Marketplace home" onClick={(e) => handleNavClick(e, "#market")}>
        <strong className="word">IDZONE</strong><span className="brand-label">Marketplace</span>
      </a>
      <nav id="main-navigation" aria-label="Main navigation">
        <div ref={dock} className="dock" data-hidden={dockHidden && !open}>{navLinks.slice(0, 4).map(link)}</div>
        <div id="secondary-links" ref={extraLinks} className={open ? "expanded" : ""}>
          {navLinks.slice(4).map(link)}
          <button className="history-link" aria-haspopup="dialog" onClick={() => {
            setOpen(false);
            toggle.current?.focus();
            onHistory();
          }}>My enquiries</button>
        </div>
      </nav>
      <button
        className="saved-nav"
        type="button"
        onClick={() => {
          onSaved();
          setOpen(false);
        }}
      >
        <Bookmark size={18} /> <span>Saved</span>
        <b>{savedCount}</b>
      </button>
      <button
        ref={toggle}
        id="menu"
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="secondary-links"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
