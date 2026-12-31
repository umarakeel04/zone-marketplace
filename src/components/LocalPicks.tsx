import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, SlidersHorizontal, Star } from "lucide-react";
import { listingPhoto } from "../data/artwork";
import { getBusinessDisplayName, listings, MAX_COMPARE, type Listing } from "../data/marketplace";
import ListingActions from "./ListingActions";
import { depthRef } from "./pageMotion";

type Props = {
  city: string;
  saved: string[];
  compared: string[];
  onSave: (id: string) => void;
  onCompare: (id: string) => void;
  onOpen: (listing: Listing, enquiry?: boolean) => void;
  onBrowse: (city: string, filters: boolean) => void;
};

const names = ["Saffronlane Kitchen", "Petal & Parcel", "Pixelnest Electronics"];

// Observe stationary wrappers so the entrance itself never retriggers the observer.
function revealOnce(node: HTMLElement | null) {
  if (!node || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !node.matches(":focus-within")) {
      node.classList.add("picks-arrived");
    }
  });
  observer.observe(node);
  return () => observer.disconnect();
}

export default function LocalPicks({ city, saved, compared, onSave, onCompare, onOpen, onBrowse }: Props) {
  const location = city || "Coimbatore";
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 1800);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <section id="local-picks" aria-labelledby="picks-heading">
      <div className="picks-title" ref={revealOnce}>
        <div>
          <small>Local picks</small>
          <h2 id="picks-heading">Around <span>{location}</span></h2>
        </div>
        <div className="picks-art" ref={depthRef} aria-hidden="true">
          <img src="/v3/star.webp" alt="" loading="lazy" />
        </div>
        <div className="picks-tools">
          <button type="button" aria-label="Filters for local listings" onClick={() => onBrowse(location, true)}>
            <SlidersHorizontal size={18} /> Filters
          </button>
          <button type="button" onClick={() => onBrowse(location, false)}>
            View all <ArrowUpRight size={19} />
          </button>
        </div>
        <svg className="picks-line" viewBox="0 0 1314 24" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 21H694Q698 21 702 18L723 4Q726 2 731 2H1314" />
        </svg>
      </div>
      <div
        className="picks-grid"
        ref={revealOnce}
        onFocus={event => event.currentTarget.classList.remove("picks-arrived")}
      >
        {names.map(name => {
          const item = listings.find(l => l.city === location && getBusinessDisplayName(l) === name);
          if (!item) return null;
          const booked = saved.includes(item.id);
          return (
            <article key={name} aria-label={name}>
              <span className="category-tag">{item.category}</span>
              <div className="pick-body">
                <button type="button" className="pick-open" onClick={() => onOpen(item)} aria-label={"Open " + name}>
                  <img src={listingPhoto(item)} loading="lazy" alt="" />
                </button>
                <div className="pick-name">
                  <button type="button" onClick={() => onOpen(item)}>{name}</button>
                  <span><Star size={17} fill="currentColor" /> {item.rating.toFixed(1)}</span>
                </div>
                <p>{item.offer}</p>
                <div className="branch-place"><MapPin size={16} /> {item.locality}, {item.city}</div>
                <ListingActions
                  featured
                  listing={item}
                  saved={booked}
                  compared={compared.includes(item.id)}
                  compareFull={compared.length >= MAX_COMPARE}
                  onCompare={() => onCompare(item.id)}
                  onEnquire={() => onOpen(item, true)}
                  onSave={() => {
                    onSave(item.id);
                    setNotice(name + (booked ? " removed" : " saved"));
                  }}
                />
              </div>
            </article>
          );
        })}
      </div>
      <div className="save-notice" aria-live="polite">{notice}</div>
    </section>
  );
}
