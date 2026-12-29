import { depthRef } from "./pageMotion";
import { useEffect, useRef, useState } from "react";
import coin from "../assets/zonecoin.webp";

export default function ZoneCoins() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);
  return (
    <>
      <section className="story rewards" id="3">
        <div className="intro">
          <div>
            <small>Coming Soon</small>
            <h2>ZONE Coins</h2>
            <p>
              Earn and redeem rewards across the entire ZONE ecosystem.
              <br />
              Unlock premium features, loyalty benefits, and exclusive access —
              powered by ZONE Coins.
            </p>
          </div>
          <button
            ref={depthRef} className="coin"
            type="button"
            aria-haspopup="dialog"
            aria-label="Enlarge ZONE Coin"
            onClick={() => setOpen(true)}
          >
            <img
              width={960}
              height={1441}
              src={coin.src}
              loading="lazy"
              alt="Silver ZONE Coin in its IDZONE presentation case"
            />
            <span>View closer ⤢</span>
          </button>
        </div>
      </section>
      <dialog
        ref={dialog}
        id="coinView"
        aria-label="ZONE Coin close-up"
        onClose={() => setOpen(false)}
        onClick={() => setOpen(false)}
      >
        <button type="button" aria-label="Close preview" autoFocus>
          ✕
        </button>
        <img
          loading="lazy"
          src={coin.src}
          alt="ZONE Coin in its IDZONE presentation case"
        />
      </dialog>
    </>
  );
}
