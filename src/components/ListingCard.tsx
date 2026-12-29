import { useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Bookmark, ChevronDown, MapPin, Star } from "lucide-react";
import {
  availabilityLabels,
  getBusinessDisplayName,
  isOpenNow,
  parsePriceParts,
  type DirectoryCategory,
  type Listing,
} from "../data/marketplace";
import { ListingHeading, ListingThumbnail } from "./ListingMedia";

const panelColors: Record<DirectoryCategory, string> = {
  Electronics: "#0e1854",
  Restaurants: "#4d1206",
  "Textiles & Apparel": "#032019",
  Groceries: "#23340c",
  Gifts: "#510d32",
  Salons: "#451743",
  Hotels: "#562815",
  Healthcare: "#003c47",
  "Home Services": "#053832",
  Automobiles: "#4e190c",
  "Industrial Supplies": "#14294c",
  Construction: "#4c3216",
  Education: "#30194e",
  "Business Services": "#103643",
};

type Props = {
  listing: Listing;
  branches: Listing[];
  onBranch: (id: string) => void;
  now: Date;
  saved: boolean;
  onSave: () => void;
  onOpen: (enquiry: boolean) => void;
  compared: boolean;
  compareFull: boolean;
  onCompare: (photo: HTMLImageElement | null) => void;
};

export default function ListingCard({
  listing,
  branches,
  onBranch,
  now,
  saved,
  onSave,
  onOpen,
  compared,
  compareFull,
  onCompare,
}: Props) {
  const [peek, setPeek] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const media = useRef<HTMLButtonElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const displayName = getBusinessDisplayName(listing);
  const { value, unit } = parsePriceParts(listing.price);
  const open = expanded || peek;

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--turn-x", -y * 9 + "deg");
    card.style.setProperty("--turn-y", x * 10 + "deg");
  }

  function toggleDetails() {
    if (expanded) return dismiss();
    setExpanded(true);
    // Reveal the panel even when the photo has scrolled behind the sticky header.
    media.current?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function dismiss() {
    setPeek(false);
    setExpanded(false);
    if (panel.current?.contains(document.activeElement))
      more.current?.focus();
  }

  return (
    <article
      className="listing-card"
      aria-label={displayName}
      data-id={listing.id}
      data-category={listing.category}
      data-city={listing.city}
      style={{ "--panel": panelColors[listing.category] } as CSSProperties}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPeek(true);
      }}
      onPointerMove={tilt}
      onPointerLeave={(event) => {
        setPeek(false);
        event.currentTarget.style.removeProperty("--turn-x");
        event.currentTarget.style.removeProperty("--turn-y");
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          dismiss();
        }
      }}
    >
      <div className="branch-shot">
        <button
          ref={media}
          type="button"
          className="card-media-link"
          onClick={() => onOpen(false)}
          title="View full business details"
          aria-label={`Open details for ${listing.name}`}
        >
          <ListingThumbnail listing={listing} />
        </button>
        <button
          type="button"
          className="save-button branch-save"
          onClick={onSave}
          aria-label={`${saved ? "Remove saved" : "Save"} ${listing.name}`}
          aria-pressed={saved}
        >
          <Bookmark size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="branch-body">
        <ListingHeading listing={listing} onClick={() => onOpen(false)} />
        <p className="branch-offer">{listing.offer}</p>
        <div className="branch-meta">
          <div className="branch-place">
            <MapPin size={15} aria-hidden="true" />
            <span>{listing.locality},</span>
            {branches.length > 1 ? (
              <label className="branch-picker">
                <span aria-hidden="true">{listing.city}</span>
                <ChevronDown size={15} aria-hidden="true" />
                <select
                  aria-label={`Change city for ${displayName}`}
                  value={listing.id}
                  onChange={(event) => onBranch(event.target.value)}
                >
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.city}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <span>{listing.city}</span>
            )}
          </div>
          <div className="listing-rating">
            <span>
              <Star size={15} fill="currentColor" aria-hidden="true" />
              {listing.rating.toFixed(1)}
            </span>
            <span>({listing.reviews})</span>
          </div>
        </div>
        <div className="branch-price">
          <span>
            {unit && "From "}
            <strong>{value}</strong>
            {unit && ` / ${unit}`}
          </span>
          <span>{listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"}</span>
        </div>
        <div className="branch-actions">
          <button type="button" onClick={() => onOpen(true)}>
            Enquire
          </button>
          <button
            type="button"
            ref={more}
            aria-controls={panelId}
            aria-expanded={open}
            onClick={toggleDetails}
          >
            {expanded ? "Less" : "More"}
          </button>
        </div>
      </div>
      <div className="branch-overlay">
        <div
          ref={panel}
          className="branch-panel"
          id={panelId}
          inert={!open}
          data-open={open}
          onFocus={() => setExpanded(true)}
        >
          <div className="branch-kind">
            <strong>{listing.type}</strong>
            <span>
              {listing.category} · ~{listing.distanceKm} km (sample)
            </span>
          </div>
          <ul>
            {listing.products.map((product) => (
              <li key={product}>{product}</li>
            ))}
          </ul>
          <div className="branch-facts">
            <span>
              {listing.deliveryAvailable ? "Delivery available" : "Delivery unavailable"} ·{" "}
              {availabilityLabels[listing.availability]}
            </span>
            <span>Replies: {listing.response.toLowerCase()}</span>
            <span>{isOpenNow(listing, now) ? "Open now" : "Closed now"} (sample hours)</span>
          </div>
          <label className="compare-check">
            <input
              type="checkbox"
              checked={compared}
              disabled={compareFull && !compared}
              onChange={() => onCompare(media.current?.querySelector("img") ?? null)}
              aria-label={`Compare ${listing.name}`}
            />
            Compare
          </label>
        </div>
      </div>
    </article>
  );
}
