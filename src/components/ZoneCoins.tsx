import SketchWord from "./SketchWord";
import { useEffect, useRef, useState } from "react";
import { MoveHorizontal, X } from "lucide-react";
import CoinLights from "./CoinLights";
import { depthRef } from "./pageMotion";

// The two faces are identical. The 8 x 6 sheet covers a half-turn, edge to edge.
const frames = 48;
function CoinViewer() {
  const [ready, setReady] = useState<"loading" | "ready" | "failed">("loading");
  const [step, setStep] = useState(0);
  const drag = useRef<{ x: number; start: number; id: number } | null>(null);
  const frame = (step + frames/2) % frames;
  const turn = (value: number) => setStep((value % (2*frames) + 2*frames) % (2*frames));

  useEffect(() => {
    let live = true;
    const sheet = new Image();
    sheet.src = "/v3/turn.webp";
    sheet.decode().then(
      () => { if (live) setReady("ready"); },
      () => { if (live) setReady("failed"); },
    );
    return () => { live = false; };
  }, []);

  return (
    <div className="coin-inspector">
      <div
        className="coin-turn"
        role="slider"
        tabIndex={0}
        aria-label="Rotate ZONE Coin"
        aria-disabled={ready !== "ready"}
        aria-valuemin={0}
        aria-valuemax={2*frames-1}
        aria-valuenow={step}
        aria-valuetext={Math.round(step*180/frames) + " degrees"}
        style={ready === "ready" ? {
          backgroundImage: "url(/v3/turn.webp)",
          backgroundSize: "800% 600%",
          backgroundPosition: (frame%8)*100/7 + "% " + Math.floor(frame/8)*20 + "%",
        } : undefined}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0 || ready !== "ready") return;
          drag.current = { x: e.clientX, start: step, id: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          const origin = drag.current;
          if (origin?.id === e.pointerId) {
            turn(origin.start + Math.round((e.clientX - origin.x) * frames / e.currentTarget.clientWidth));
          }
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onKeyDown={e => {
          if (ready !== "ready") return;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") turn(step-1);
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") turn(step+1);
          else if (e.key === "Home") turn(0);
          else if (e.key === "End") turn(2*frames-1);
          else return;
          e.preventDefault();
        }}
      />
      <p role="status">
        {ready === "ready" && <MoveHorizontal size={19} aria-hidden="true" />}
        {ready === "loading" ? "Loading rotation…" : ready === "failed" ? "Rotation unavailable" : "Drag or use arrow keys to rotate"}
      </p>
    </div>
  );
}

export default function ZoneCoins() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <section className="story rewards" id="3">
        {!open && <CoinLights />}
        <div className="intro">
          <div>
            <small>Coming Soon</small>
            <h2><SketchWord mark="zone">ZONE</SketchWord> <SketchWord mark="coins">Coins</SketchWord></h2>
            <p>Earn and redeem rewards across ZONE.</p>
            <button type="button" className="view-coin" aria-haspopup="dialog" onClick={show}>
              View the coin ↗
            </button>
          </div>
          <button
            ref={depthRef} className="coin"
            type="button"
            aria-haspopup="dialog"
            aria-label="Enlarge ZONE Coin"
            onClick={show}
          >
            <img width="800" height="800" src="/v3/silver.webp" alt="Silver ZONE Coin" loading="lazy" />
          </button>
        </div>
      </section>
      <dialog
        ref={dialog}
        id="coinView"
        aria-label="ZONE Coin close-up"
        onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        <button type="button" aria-label="Close preview" autoFocus onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        {open && <><CoinLights /><CoinViewer /></>}
      </dialog>
    </>
  );
}
