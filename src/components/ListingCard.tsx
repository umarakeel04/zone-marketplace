import ListingActions from "./ListingActions";
import { useId, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, MapPin, Star } from "lucide-react";
import {
  getBusinessDisplayName,
  isOpenNow,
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
  const [expanded, setExpanded] = useState(false);
  const media = useRef<HTMLButtonElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const displayName = getBusinessDisplayName(listing);
  return (
    <article
      className="listing-card"
      aria-label={displayName}
      data-id={listing.id}
      data-category={listing.category}
      data-city={listing.city}
      style={{ "--panel": panelColors[listing.category] } as CSSProperties}
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape") {
          event.preventDefault();
          setExpanded(false);
          more.current?.focus();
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
          <span className="category-tag">{listing.category}</span>
        </button>
      </div>
      <button
        type="button"
        className="branch-more"
        ref={more}
        aria-controls={panelId}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Less" : "More"} <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div className="branch-overlay">
        <div className="branch-panel" tabIndex={0} id={panelId} inert={!expanded} data-open={expanded}>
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
              {listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"}
            </span>
            <span>Replies: {listing.response.toLowerCase()}</span>
            <span>{isOpenNow(listing, now) ? "Open now" : "Closed now"} (sample hours)</span>
          </div>
        </div>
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
        <ListingActions
          listing={listing}
          saved={saved}
          compared={compared}
          compareFull={compareFull}
          onSave={onSave}
          onCompare={() => onCompare(media.current?.querySelector("img") ?? null)}
          onEnquire={() => onOpen(true)}
        />
      </div>
    </article>
  );
}
