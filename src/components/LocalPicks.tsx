import SketchWord from "./SketchWord";
import { resetCard, tiltCard } from "./cardMotion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Bookmark, Check, MapPin, SlidersHorizontal, Star } from "lucide-react";
import { listingPhoto } from "../data/artwork";
import { availabilityLabels, getBusinessDisplayName, listings, parsePriceParts, MAX_COMPARE, type Listing } from "../data/marketplace";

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

export default function LocalPicks({ city, saved, compared, onSave, onCompare, onOpen, onBrowse }: Props) {
  const location = city || "Coimbatore";
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2200);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <section id="local-picks" aria-labelledby="picks-heading">
      <small>Local picks</small>
      <div className="picks-title">
        <h2 id="picks-heading">Around <SketchWord key={location} mark="city">{location}</SketchWord></h2>
        <button type="button" aria-label="Filters for local listings" onClick={() => onBrowse(location, true)}>
          <SlidersHorizontal size={18} /> Filters
        </button>
        <button type="button" onClick={() => onBrowse(location, false)}>View all <ArrowUpRight size={19} /></button>
      </div>
      <div className="picks-grid" role="group" aria-label={`Featured businesses in ${location}`}>
        {names.map(name => {
          const item = listings.find(l => l.city === location && getBusinessDisplayName(l) === name);
          if (!item) return null;
          const { value, unit } = parsePriceParts(item.price);
          const booked = saved.includes(item.id);
          const selected = compared.includes(item.id);
          return (
            <article key={item.id} aria-label={name} onPointerMove={tiltCard} onPointerLeave={resetCard}>
              <div className="pick-photo">
                <button className="pick-open" onClick={() => onOpen(item)} aria-label={"Open " + name}>
                  <img src={listingPhoto(item)} loading="lazy" alt="" />
                  <span className="category-tag">{item.category} · {item.city}</span>
                </button>
                <button className="pick-bookmark" aria-label={"Bookmark " + name} aria-pressed={booked}
                  onClick={() => {
                    onSave(item.id);
                    setNotice(name + (booked ? " removed" : " saved"));
                  }}>
                  {booked ? <Check size={19} /> : <Bookmark size={19} />}
                </button>
              </div>
              <div className="pick-name">
                <button onClick={() => onOpen(item)}>{name}</button>
                <span><Star size={17} /> {item.rating.toFixed(1)}</span>
              </div>
              <p>{item.offer}</p>
              <span><MapPin size={15} /> {item.locality}</span>
              <div className="branch-price">
                <span>{unit && "From "}<strong>{value}</strong>{unit && ` / ${unit}`}</span>
                <span>{availabilityLabels[item.availability]}</span>
              </div>
              <div className="branch-actions">
                <button onClick={() => onOpen(item, true)}>Enquire</button>
                <button aria-pressed={selected} disabled={!selected && compared.length >= MAX_COMPARE}
                  onClick={() => onCompare(item.id)}>{selected ? "Remove" : "Compare +"}</button>
              </div>
            </article>
          );
        })}
      </div>
      <div className="save-notice" aria-live="polite">{notice}</div>
    </section>
  );
}
