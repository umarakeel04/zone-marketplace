// Observe the text so paths that extend past its bounds don't trigger their own replay.
function watchWord(word: HTMLSpanElement | null) {
  if (!word || typeof IntersectionObserver === "undefined") return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.6) word.dataset.ink = "draw";
    else if (!entry.isIntersecting) word.dataset.ink = "ready";
  }, { threshold: [0, 0.6] });
  word.dataset.ink = "ready";
  observer.observe(word);
  return () => observer.disconnect();
}

const strokes = {
  explore: { box: "0 0 382 48", d: "M4 27 C72 8 188 5 241 18 C310 36 318 3 292 5 C263 7 269 49 331 30 Q353 23 377 10 M353 7 Q365 6 378 9 Q373 20 364 31" },
  about: { box: "0 0 410 35", d: "M3 24 C111 1 325 0 402 18 Q352 18 284 30" },
  right: { box: "0 0 210 28", d: "M3 20 Q74 4 194 6 Q217 8 186 11 Q150 14 113 24" },
  favourites: { box: "0 0 630 40",
    d: "M7 26 C121 7 357 -3 550 5 Q616 9 595 13 Q467 21 385 36 Q513 22 624 34" },
  window: { box: "0 0 490 40",
    d: "M5 23 C90 10 232 5 318 18 C354 27 364 -3 380 17 C396 41 423 -9 436 15 C447 36 468 1 486 9" },
  what: { box: "0 0 232 40",
    d: "M1 18 Q85 5 199 7 Q111 18 87 29 Q187 18 230 22" },
  city: { box: "0 0 424 40",
    d: "M3 23 C88 3 264 1 369 12 C435 18 414 24 342 24 Q285 24 240 36" },
  zone: { box: "0 0 250 40",
    d: "M0 8 Q125 -5 246 12" },
  coins: { box: "0 0 290 146",
    d: "M233 17 C167 -18 5 16 3 75 C-1 167 289 150 286 57 Q283 -5 127 7" },
};

type Mark = keyof typeof strokes | "local" | "looking";

function Rays() {
  return (
    <svg className="pen-rays" viewBox="-5 -40 80 74" aria-hidden="true">
      <path pathLength="1" d="M1 1 Q-2 -17 0 -34" />
      <path pathLength="1" d="M21 8 Q33 -12 45 -24" />
      <path pathLength="1" d="M34 28 Q54 22 69 23" />
    </svg>
  );
}

export default function SketchWord({ mark, children }: { mark: Mark; children: string }) {
  return (
    <span className={`swash sketch-${mark}`} ref={watchWord}>
      {children}
      {mark === "looking" ? (
        <svg className="pen-line" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
          {["M3 19 Q22 17 76 16", "M87 16 L138 14", "M149 14 L198 12",
            "M221 12 Q254 10 321 9", "M332 9 L395 7"].map(d => (
            <path key={d} pathLength="1" d={d} />
          ))}
        </svg>
      ) : mark !== "local" && (
        <svg className="pen-line" viewBox={strokes[mark].box}
          preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d={strokes[mark].d} />
        </svg>
      )}
      {(mark === "local" || mark === "window" || mark === "coins") && <Rays />}
      {mark === "about" && (
        <svg className="pen-star" viewBox="-8 -8 95 95" aria-hidden="true">
          <path pathLength="1" d="M41 4 Q36 25 30 30 Q24 35 2 39 Q25 42 30 47 Q35 52 40 75 Q45 51 50 46 Q55 41 76 38 Q54 34 49 29 Q44 24 41 4Z" />
          <path pathLength="1" d="M70 0 Q67 12 59 13 Q68 14 70 25 Q72 16 82 13 Q72 11 70 0Z" />
        </svg>
      )}
      {mark === "city" && (
        <svg className="pen-heart" viewBox="-4 -15 92 86" aria-hidden="true">
          <path pathLength="1" d="M44 61 C32 51 -9 36 0 10 C6 -9 29 -4 37 14 C40 -7 64 -20 74 -5 C94 22 52 48 39 66" />
        </svg>
      )}
    </span>
  );
}
