import { useLayoutEffect, useRef, type RefObject } from "react";
import { X } from "lucide-react";
import { MAX_COMPARE, type Listing } from "../data/marketplace";
import { listingPhoto } from "../data/artwork";

export type Flight = { id: string; src: string; from: DOMRect };

function Thumbnail({
  listing,
  remove,
  flight,
}: {
  listing: Listing;
  remove: () => void;
  flight: RefObject<Flight | null>;
}) {
  const target = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const job = flight.current;
    const img = target.current;
    if (!img || job?.id !== listing.id) return;
    flight.current = null;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const to = img.getBoundingClientRect();
    const { from } = job;
    const copy = new Image();
    copy.src = job.src;
    copy.alt = "";
    copy.className = "compare-flight";
    Object.assign(copy.style, {
      left: to.left + "px",
      top: to.top + "px",
      width: to.width + "px",
      height: to.height + "px",
    });
    document.body.append(copy);
    const dx = from.left + from.width / 2 - to.left - to.width / 2;
    const dy = from.top + from.height / 2 - to.top - to.height / 2;
    const animation = copy.animate(
      [
        {
          transform: `translate(${dx}px,${dy}px) scale(${from.width / to.width},${from.height / to.height})`,
          opacity: 0.8,
        },
        {
          transform: `translate(${dx * 0.55}px,${dy * 0.5 - 65}px) scale(2.1) rotate(-8deg)`,
          opacity: 1,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 530, easing: "cubic-bezier(.22,.65,.3,1)" },
    );
    const finish = () => {
      copy.remove();
      motion.removeEventListener("change", finish);
    };
    motion.addEventListener("change", finish);
    animation.onfinish = finish;
    return () => {
      animation.cancel();
      finish();
    };
  }, [flight, listing.id]);

  return (
    <button
      type="button"
      onClick={remove}
      aria-label={`Remove ${listing.name} from comparison`}
      title={listing.name}
    >
      <img
        ref={target}
        src={listing.thumbnailUrl || listingPhoto(listing)}
        alt=""
        width="48"
        height="48"
      />
      <X size={14} aria-hidden="true" />
    </button>
  );
}

export default function ComparisonTray({
  items,
  flight,
  remove,
  clear,
  compare,
}: {
  items: Listing[];
  flight: RefObject<Flight | null>;
  remove: (id: string) => void;
  clear: () => void;
  compare: () => void;
}) {
  return (
    <aside className="selection-tray" aria-label="Comparison tray">
      <div className="tray-thumbs">
        {items.map((item) => (
          <Thumbnail key={item.id} listing={item} remove={() => remove(item.id)} flight={flight} />
        ))}
      </div>
      <div className="tray-caption" aria-live="polite">
        <strong>
          {items.length} of {MAX_COMPARE} selected
        </strong>
        <p>
          {items.length === MAX_COMPARE
            ? "Maximum reached. Remove a selection to choose another."
            : items.length === 1
              ? "Select one more business to compare."
              : "Compare listings across categories and cities."}
        </p>
      </div>
      <button type="button" className="tray-clear" onClick={clear}>
        Clear comparison
      </button>
      <button type="button" className="tray-compare" disabled={items.length < 2} onClick={compare}>
        Compare businesses
      </button>
    </aside>
  );
}
