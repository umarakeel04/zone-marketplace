import { useState } from "react";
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
  return (
    <header>
      <a href="https://idzone.in/" aria-label="IDZONE Home">
        <strong className="word">
          <i />
          IDZONE
        </strong>
      </a>
      <nav className={open ? "open" : ""} aria-label="Main navigation">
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
        onClick={() => setOpen((v) => !v)}
      >
        <Menu />
      </button>
    </header>
  );
}
