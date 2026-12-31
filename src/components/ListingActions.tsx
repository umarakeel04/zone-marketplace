import { ArrowUpRight, Bookmark, Check, Plus } from "lucide-react";
import { availabilityLabels, getBusinessDisplayName, parsePriceParts, type Listing } from "../data/marketplace";

type Props = {
  listing: Listing;
  saved: boolean;
  compared: boolean;
  compareFull: boolean;
  onCompare: () => void;
  onSave: () => void;
  onEnquire: () => void;
  featured?: boolean;
};

export default function ListingActions({
  listing, saved, compared, compareFull, onCompare, onSave, onEnquire, featured,
}: Props) {
  const { value, unit } = parsePriceParts(listing.price);
  const saveLabel = featured ? "Bookmark" : saved ? "Remove saved" : "Save";
  return (
    <>
      <div className="branch-price">
        <span>{unit && "From "}<strong>{value}</strong>{unit && ` / ${unit}`}</span>
        <span className="availability" data-status={listing.availability}>
          {availabilityLabels[listing.availability]}
        </span>
      </div>
      <div className="branch-actions">
        <button type="button" onClick={onEnquire}>
          Enquire <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        <label className="compare-check">
          <input
            type="checkbox"
            checked={compared}
            disabled={compareFull && !compared}
            onChange={onCompare}
            aria-label={`Compare ${listing.name}`}
          />
          Compare {compared ? <Check size={16} /> : <Plus size={16} />}
        </label>
        <button
          type="button"
          className={featured ? "pick-bookmark" : "save-button branch-save"}
          aria-label={`${saveLabel} ${featured ? getBusinessDisplayName(listing) : listing.name}`}
          aria-pressed={saved}
          onClick={onSave}
        >
          {saved ? <Check size={20} /> : <Bookmark size={19} />}
        </button>
      </div>
    </>
  );
}
