import { useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Bookmark, ChevronLeft, ChevronRight, Clock, MapPin, Sparkles, Star, Tag, Truck } from "lucide-react";
import {
  featuredTabs,
  getBusinessDisplayName,
  getFeaturedListings,
  type FeaturedTabId,
  type Listing,
} from "../data/marketplace";
import { ListingThumbnail, VendorLogo } from "./ListingMedia";

type Props = {
  city: string;
  savedIds: string[];
  onSave: (id: string) => void;
  onOpenBusiness: (listing: Listing) => void;
  onSeeAll: (tab: FeaturedTabId) => void;
};

export default function FeaturedBusinesses({ city, savedIds, onSave, onOpenBusiness, onSeeAll }: Props) {
  const [activeTab, setActiveTab] = useState<FeaturedTabId>("featured");
  const trackRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => getFeaturedListings(activeTab, city, 8), [activeTab, city]);
  const currentMeta = featuredTabs.find((tab) => tab.id === activeTab)!;

  function scrollTrack(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(290, el.clientWidth * 0.72),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <section className="directory-section featured-section" id="featured" aria-labelledby="featured-heading">
      <div className="featured-header">
        <div>
          <div className="featured-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            <span>Demo recommendations · Not verified or sponsored</span>
          </div>
          <h2 id="featured-heading">Discover featured businesses</h2>
          <p>{currentMeta.description}{city && activeTab === "nearby" ? ` Focused on ${city}.` : ""}</p>
        </div>

        <div className="featured-controls">
          <button type="button" className="featured-see-all" onClick={() => onSeeAll(activeTab)}>
            See all <ArrowRight size={15} aria-hidden="true" />
          </button>
          <div className="carousel-nav" aria-label="Scroll featured businesses">
            <button type="button" onClick={() => scrollTrack(-1)} aria-label="Previous featured businesses">
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => scrollTrack(1)} aria-label="Next featured businesses">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="featured-tabs" role="tablist" aria-label="Featured collections">
        {featuredTabs.map((tab) => {
          const label = tab.id === "nearby" && city ? `Near ${city}` : tab.label;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`featured-tab ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => {
                setActiveTab(tab.id);
                if (trackRef.current) trackRef.current.scrollLeft = 0;
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="featured-track" ref={trackRef}>
        {items.map((listing) => {
          const displayName = getBusinessDisplayName(listing);
          const saved = savedIds.includes(listing.id);
          return (
            <article className="atrio-card" key={`${activeTab}-${listing.id}`} data-id={listing.id}>
              <div className="atrio-card-top">
                <VendorLogo listing={listing} size="md" />
                <div className="atrio-card-identity">
                  <button type="button" className="atrio-name" onClick={() => onOpenBusiness(listing)}>
                    {displayName}
                  </button>
                  <div className="atrio-badges">
                    <span className="atrio-type-pill">{listing.type}</span>
                    <span className="atrio-rating-pill">
                      <Star size={11} fill="currentColor" aria-hidden="true" /> {listing.rating.toFixed(1)}
                    </span>
                    {activeTab === "recent" && (
                      <span className="atrio-context-pill">
                        <Clock size={10} aria-hidden="true" /> {listing.addedDaysAgo}d ago
                      </span>
                    )}
                    {activeTab === "nearby" && (
                      <span className="atrio-context-pill">
                        <MapPin size={10} aria-hidden="true" /> ~{listing.distanceKm} km
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className={`save-button atrio-save ${saved ? "is-saved" : ""}`}
                  onClick={() => onSave(listing.id)}
                  aria-label={`${saved ? "Remove saved" : "Save"} ${listing.name}`}
                  aria-pressed={saved}
                >
                  <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                </button>
              </div>

              <ul className="atrio-meta-list">
                <li>
                  <Tag size={13} aria-hidden="true" />
                  <span>{listing.products.slice(0, 3).join(", ")}</span>
                </li>
                <li>
                  <MapPin size={13} aria-hidden="true" />
                  <span>{listing.locality}, {listing.city}</span>
                </li>
                <li>
                  <Truck size={13} aria-hidden="true" />
                  <span>
                    {listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"} · {listing.deliveryAvailable ? "Delivery available" : "In-person service"}
                  </span>
                </li>
              </ul>

              <button
                type="button"
                className="atrio-media-link"
                onClick={() => onOpenBusiness(listing)}
                aria-label={`View ${displayName} details`}
              >
                <ListingThumbnail listing={listing} className="atrio-thumb" eager>
                  <span className="atrio-thumb-cat">{listing.category}</span>
                </ListingThumbnail>
              </button>

              <button type="button" className="atrio-cta" onClick={() => onOpenBusiness(listing)}>
                <span>{listing.price}</span>
                <span className="atrio-cta-action">
                  View details <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
