import { depthRef } from "./pageMotion";
import { MapPin, ArrowUpRight, Bookmark, ChevronDown, Clock, Filter, MessageSquare, Scale, Search, SlidersHorizontal, Star, Truck, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  availabilityLabels,
  businessTypes,
  cities,
  directoryCategories,
  filterListings,
  getBusinessDisplayName,
  listings,
  MAX_COMPARE,
  MAX_QUERY_LENGTH,
  isOpenNow,
  parsePriceParts,
  tidyQuery,
  toggleComparison,
  type AvailabilityStatus,
  type DirectoryCategory,
  type Filters,
  type Listing,
} from "../data/marketplace";
import { objectImage } from "../data/artwork";
import CompareDialog from "./CompareDialog";
import { ListingHeading, ListingMetaLabels, ListingThumbnail, VendorLogo } from "./ListingMedia";

export function CategoryGrid({ category, city, onCategory }: { category: string; city: string; onCategory: (name: DirectoryCategory) => void }) {
  return (
    <section className="directory-section" id="categories">
      <div className="section-heading">
        <div>
          <h2>Browse by category</h2>
          <p>Explore everyday services and business supplies.</p>
        </div>
        <span className="muted category-location"><MapPin size={16} aria-hidden="true" /> {city || "All India"}</span>
      </div>
      <div className="category-grid">
        {directoryCategories.map((cat) => (
          <button
            ref={depthRef} className={`category-tile ${category === cat.name ? "active" : ""}`}
            key={cat.name}
            onClick={() => onCategory(cat.name)}
            aria-pressed={category === cat.name}
          >
            <img className="category-object" src={objectImage(cat.icon)} alt="" width="114" height="100" loading="lazy" />
            <strong>{cat.name}</strong>
            <span>{listings.filter((l) => l.category === cat.name && (!city || city === l.city)).length} listings</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  empty,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly ({ value: string; label: string } | string)[];
  empty: string;
}) {
  return (
    <label className="filter-field">
      <span>{label}</span>
      <span className="select-wrap">
        <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{empty}</option>
          {options.map((o) => {
            const val = typeof o === "string" ? o : o.value;
            const lbl = typeof o === "string" ? o : o.label;
            return (
              <option key={val} value={val}>
                {lbl}
              </option>
            );
          })}
        </select>
        <ChevronDown size={16} />
      </span>
    </label>
  );
}

function OpeningPill({ listing, now }: { listing: Listing; now: Date }) {
  const open = isOpenNow(listing, now);
  return (
    <span className={`opening-status ${open ? "is-open" : "is-closed"}`}>
      <Clock size={11} aria-hidden="true" />
      {open ? "Open now" : "Closed now"}
    </span>
  );
}

export function ListingCard({
  listing,
  saved,
  onSave,
  onOpen,
  compared,
  compareFull,
  onCompare,
  now,
  showCompare = true,
}: {
  listing: Listing;
  now: Date;
  saved: boolean;
  onSave: () => void;
  onOpen: (enquiry: boolean) => void;
  compared?: boolean;
  compareFull?: boolean;
  onCompare?: () => void;
  showCompare?: boolean;
}) {
  const displayName = getBusinessDisplayName(listing);
  const { value: priceMain, unit: priceUnit } = parsePriceParts(listing.price);

  return (
    <article
      className="listing-card beintrade-card"
      data-id={listing.id}
      data-category={listing.category}
      data-city={listing.city}
    >
      <div className="card-media-stage">
        <button
          type="button"
          className="card-media-link"
          onClick={() => onOpen(false)}
          aria-label={`Open details for ${displayName}`}
        >
          <ListingThumbnail listing={listing} className="card-thumb">
            <span className="listing-type-badge">{listing.type}</span>
          </ListingThumbnail>
        </button>
        <button
          type="button"
          className={`save-button media-save-button ${saved ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={`${saved ? "Remove saved" : "Save"} ${listing.name}`}
          aria-pressed={saved}
        >
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="card-content-panel">
        <div className="card-vendor-head">
          <VendorLogo listing={listing} size="sm" />
          <div className="card-vendor-title">
            <ListingHeading listing={listing} onClick={() => onOpen(false)} />
            <span className="card-vendor-sub">
              {listing.type} · ~{listing.distanceKm} km (sample)
            </span>
          </div>
        </div>

        <ListingMetaLabels listing={listing} />

        <div className="listing-rating-row">
          <div className="listing-rating">
            <span>
              <Star size={12} fill="currentColor" aria-hidden="true" /> {listing.rating.toFixed(1)}
            </span>
            <span className="muted">({listing.reviews})</span>
          </div>
          <OpeningPill listing={listing} now={now} />
          <span className={`availability-pill is-${listing.availability}`}>
            {availabilityLabels[listing.availability]}
          </span>
        </div>

        <p className="listing-offer">{listing.offer}</p>

        <div className="product-tags">
          {listing.products.slice(0, 3).map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>

        <div className="card-price-footer">
          <div className="card-price-block">
            <span className="card-price-label">
              {priceUnit ? `From ${priceMain}` : priceMain}
              {priceUnit && <span className="card-price-unit"> / {priceUnit}</span>}
            </span>
            <div className="card-price-meta">
              {listing.moq ? (
                <span className="moq-pill">MOQ {listing.moq}</span>
              ) : (
                <span className="moq-pill is-flex">Flexible qty</span>
              )}
              {listing.deliveryAvailable && (
                <span className="delivery-hint">
                  <Truck size={11} aria-hidden="true" /> Delivery
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="card-arrow-cta"
            onClick={() => onOpen(false)}
            aria-label={`View details for ${displayName}`}
            title="View full business details"
          >
            <ArrowUpRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="card-utility-row">
          <button type="button" className="card-enquire-link" onClick={() => onOpen(true)}>
            <MessageSquare size={14} aria-hidden="true" /> Enquire
          </button>
          {showCompare && onCompare && (
            <label className="compare-check">
              <input
                type="checkbox"
                checked={Boolean(compared)}
                disabled={Boolean(compareFull && !compared)}
                onChange={onCompare}
                aria-label={`Compare ${listing.name}`}
              />
              Compare
            </label>
          )}
        </div>
      </div>
    </article>
  );
}

const availabilityOptions: { value: AvailabilityStatus; label: string }[] = [
  { value: "in_stock", label: "In stock" },
  { value: "booking_open", label: "Booking open" },
  { value: "made_to_order", label: "Made to order" },
  { value: "on_enquiry", label: "On enquiry" },
];

const distanceOptions = [
  { value: "3", label: "Within 3 km" },
  { value: "5", label: "Within 5 km" },
  { value: "10", label: "Within 10 km" },
  { value: "15", label: "Within 15 km" },
] as const;

export function Directory({
  filters,
  setFilters,
  savedIds,
  onSave,
  onOpen,
  onReset,
  onSearchSubmit,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  savedIds: string[];
  onSave: (id: string) => void;
  onOpen: (listing: Listing, enquiry: boolean) => void;
  onReset: () => void;
  onSearchSubmit?: (query: string) => void;
}) {
  const [visibleCount, setVisibleCount] = useState(9);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(interval);
  }, []);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(filters.query);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const comparedBusinesses = compareIds.flatMap((id) => listings.filter((l) => l.id === id));

  useEffect(() => {
    setLocalQuery(filters.query);
  }, [filters.query]);
  useEffect(() => {
    setVisibleCount(9);
  }, [filters]);

  const results = useMemo(() => filterListings(filters, savedIds, now), [filters, savedIds, now]);
  const update = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch });
  const areas = cities.find((c) => c.name === filters.city)?.areas ?? [];

  const activeCount = [
    filters.query,
    filters.city,
    filters.locality,
    filters.category,
    filters.type,
    filters.minRating,
    filters.openNow,
    filters.savedOnly,
    filters.minPrice,
    filters.maxPrice,
    filters.maxMoq,
    filters.availability,
    filters.deliveryOnly,
    filters.maxDistance,
    filters.sort !== "recommended",
  ].filter(Boolean).length;
  const active = activeCount > 0;

  function resetAll() {
    setLocalQuery("");
    onReset();
  }

  const sortLabel: Record<Filters["sort"], string> = {
    recommended: "Recommended",
    rating: "Top rated",
    reviews: "Most reviewed",
    name: "Name A–Z",
    price_asc: "Price: Low to High",
    price_desc: "Price: High to Low",
  };

  return (
    <section className="directory-section results-section" id="listings">
      <div className="section-heading">
        <div>
          <h2>{filters.savedOnly ? "Saved businesses" : filters.category || "Explore businesses"}</h2>
          <p>
            {filters.savedOnly
              ? "Your shortlist is stored on this device."
              : `Discover suppliers, shops and service providers ${filters.city ? `in ${filters.city}` : "across India"}.`}
          </p>
        </div>
        <button
          className="secondary-button mobile-filter-toggle"
          aria-label="Filters"
          aria-controls="directory-filters"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          <SlidersHorizontal size={18} /> Filters
          {activeCount > 0 && <span className="filter-count">{activeCount}</span>}
        </button>
      </div>

      <div className="directory-layout">
        <aside id="directory-filters" className={`filter-panel ${filtersOpen ? "filters-open" : ""}`}>
          <div className="filter-top">
            <h3>
              <Filter size={17} /> Filters
            </h3>
            <button className="text-button" onClick={resetAll}>
              Reset
            </button>
          </div>

          <form
            className="inline-search"
            onSubmit={(e) => {
              e.preventDefault();
              const cleaned = tidyQuery(localQuery);
              setLocalQuery(cleaned);
              update({ query: cleaned });
              if (cleaned && onSearchSubmit) onSearchSubmit(cleaned);
            }}
          >
            <input
              type="search"
              maxLength={MAX_QUERY_LENGTH}
              aria-label="Filter keywords"
              placeholder="Search listings"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
            />
            {localQuery && (
              <button
                type="button"
                aria-label="Clear keyword filter"
                onClick={() => {
                  setLocalQuery("");
                  update({ query: "" });
                }}
              >
                <X size={16} />
              </button>
            )}
            <button aria-label="Apply keyword filter" type="submit">
              <Search size={18} />
            </button>
          </form>

          <SelectField
            label="City"
            value={filters.city}
            onChange={(city) => update({ city, locality: "" })}
            options={cities.map((c) => c.name)}
            empty="All India"
          />
          {filters.city && (
            <SelectField
              label="Locality"
              value={filters.locality}
              onChange={(locality) => update({ locality })}
              options={areas}
              empty="All localities"
            />
          )}
          <SelectField
            label="Category"
            value={filters.category}
            onChange={(category) => update({ category })}
            options={directoryCategories.map((c) => c.name)}
            empty="All categories"
          />
          <SelectField
            label="Business type"
            value={filters.type}
            onChange={(type) => update({ type })}
            options={businessTypes}
            empty="All business types"
          />

          <div className="filter-group">
            <span className="filter-group-label">Indicative price range (₹)</span>
            <div className="filter-range-row">
              <input
                type="number"
                min={0}
                inputMode="numeric"
                aria-label="Minimum price"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => update({ minPrice: e.target.value })}
              />
              <span aria-hidden="true">–</span>
              <input
                type="number"
                min={0}
                inputMode="numeric"
                aria-label="Maximum price"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => update({ maxPrice: e.target.value })}
              />
            </div>
          </div>

          <label className="filter-field">
            <span>Max MOQ (units / kg / pcs)</span>
            <input
              className="filter-number-input"
              type="number"
              min={0}
              inputMode="numeric"
              aria-label="Maximum MOQ"
              placeholder="Any MOQ"
              value={filters.maxMoq}
              onChange={(e) => update({ maxMoq: e.target.value })}
            />
          </label>

          <SelectField
            label="Availability"
            value={filters.availability}
            onChange={(availability) => update({ availability: availability as Filters["availability"] })}
            options={availabilityOptions}
            empty="Any availability"
          />

          <SelectField
            label="Distance (sample)"
            value={filters.maxDistance}
            onChange={(maxDistance) => update({ maxDistance })}
            options={distanceOptions}
            empty="Any distance"
          />

          <label className="check-field">
            <input
              type="checkbox"
              checked={filters.deliveryOnly}
              onChange={(e) => update({ deliveryOnly: e.target.checked })}
            />
            Delivery available
          </label>
          <label className="check-field">
            <input
              type="checkbox"
              checked={filters.minRating}
              onChange={(e) => update({ minRating: e.target.checked })}
            />
            Sample rating 4.0+
          </label>
          <label className="check-field">
            <input
              type="checkbox"
              checked={filters.openNow}
              onChange={(e) => update({ openNow: e.target.checked })}
            />
            Open now (sample hours)
          </label>
          <label className="check-field">
            <input
              type="checkbox"
              checked={filters.savedOnly}
              onChange={(e) => update({ savedOnly: e.target.checked })}
            />
            Saved businesses only
          </label>

          <div className="filter-demo">
            <span className="demo-dot" /> Demo data only. Prices, MOQ, stock, delivery &amp; distances are illustrative.
          </div>
        </aside>

        <div className="results-main">
          <div className="results-toolbar">
            <span role="status" className="result-count">
              <strong>{results.length}</strong> {results.length === 1 ? "result" : "results"}
              {filters.query && <> for “{filters.query}”</>}
            </span>
            <label className="sort-field">
              <span>Sort by</span>
              <select
                aria-label="Sort listings"
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as Filters["sort"] })}
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Top rated</option>
                <option value="reviews">Most reviewed</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Name A–Z</option>
              </select>
              <ChevronDown size={15} />
            </label>
          </div>

          <div className="discovery-quick-filters">
            <button type="button" aria-pressed={filters.openNow} onClick={() => update({ openNow: !filters.openNow })}>
              <Clock size={15} /> Open now <span>· sample</span>
            </button>
            <button type="button" aria-pressed={filters.minRating} onClick={() => update({ minRating: !filters.minRating })}>
              <Star size={15} /> 4.0+ rated
            </button>
            <button type="button" aria-pressed={filters.deliveryOnly} onClick={() => update({ deliveryOnly: !filters.deliveryOnly })}>
              <Truck size={15} /> Delivery
            </button>
            <button
              type="button"
              aria-pressed={filters.availability === "in_stock"}
              onClick={() => update({ availability: filters.availability === "in_stock" ? "" : "in_stock" })}
            >
              In stock
            </button>
          </div>

          {active && (
            <div className="active-filters">
              {filters.query && (
                <button aria-label="Remove keyword filter" onClick={() => { setLocalQuery(""); update({ query: "" }); }}>
                  {filters.query}
                  <X size={13} />
                </button>
              )}
              {filters.city && (
                <button aria-label="Remove city filter" onClick={() => update({ city: "", locality: "" })}>
                  {filters.city}
                  <X size={13} />
                </button>
              )}
              {filters.locality && (
                <button aria-label="Remove locality filter" onClick={() => update({ locality: "" })}>
                  {filters.locality}
                  <X size={13} />
                </button>
              )}
              {filters.category && (
                <button aria-label="Remove category filter" onClick={() => update({ category: "" })}>
                  {filters.category}
                  <X size={13} />
                </button>
              )}
              {filters.type && (
                <button aria-label="Remove business type filter" onClick={() => update({ type: "" })}>
                  {filters.type}
                  <X size={13} />
                </button>
              )}
              {(filters.minPrice || filters.maxPrice) && (
                <button aria-label="Remove price filter" onClick={() => update({ minPrice: "", maxPrice: "" })}>
                  ₹{filters.minPrice || "0"}–₹{filters.maxPrice || "∞"}
                  <X size={13} />
                </button>
              )}
              {filters.maxMoq && (
                <button aria-label="Remove MOQ filter" onClick={() => update({ maxMoq: "" })}>
                  MOQ ≤ {filters.maxMoq}
                  <X size={13} />
                </button>
              )}
              {filters.availability && (
                <button aria-label="Remove availability filter" onClick={() => update({ availability: "" })}>
                  {availabilityLabels[filters.availability]}
                  <X size={13} />
                </button>
              )}
              {filters.maxDistance && (
                <button aria-label="Remove distance filter" onClick={() => update({ maxDistance: "" })}>
                  Within {filters.maxDistance} km
                  <X size={13} />
                </button>
              )}
              {filters.deliveryOnly && (
                <button aria-label="Remove delivery filter" onClick={() => update({ deliveryOnly: false })}>
                  Delivery
                  <X size={13} />
                </button>
              )}
              {filters.minRating && (
                <button aria-label="Remove rating filter" onClick={() => update({ minRating: false })}>
                  4.0+ rating
                  <X size={13} />
                </button>
              )}
              {filters.openNow && (
                <button aria-label="Remove open now filter" onClick={() => update({ openNow: false })}>
                  Open now
                  <X size={13} />
                </button>
              )}
              {filters.savedOnly && (
                <button aria-label="Remove saved filter" onClick={() => update({ savedOnly: false })}>
                  Saved
                  <X size={13} />
                </button>
              )}
              {filters.sort !== "recommended" && (
                <button aria-label="Remove sort" onClick={() => update({ sort: "recommended" })}>
                  {sortLabel[filters.sort]}
                  <X size={13} />
                </button>
              )}
              <button onClick={resetAll} className="clear-filters">
                Clear all
              </button>
            </div>
          )}

          {compareIds.length > 0 && (
            <div className="comparison-bar">
              <div>
                <strong>
                  <Scale size={18} /> {compareIds.length} of {MAX_COMPARE} selected
                </strong>
                <p>
                  {compareIds.length === MAX_COMPARE
                    ? "Maximum reached. Remove a selection to choose another."
                    : compareIds.length === 1
                      ? "Select one more business to compare."
                      : "Compare listings across categories and cities."}
                </p>
              </div>
              <div className="comparison-bar-actions">
                <button className="text-button" onClick={() => setCompareIds([])}>
                  Clear comparison
                </button>
                <button className="primary-button" disabled={compareIds.length < 2} onClick={() => setCompareOpen(true)}>
                  Compare businesses
                </button>
              </div>
            </div>
          )}

          {results.length ? (
            <>
              <div className="listing-grid">
                {results.slice(0, visibleCount).map((l) => (
                  <ListingCard
                    key={l.id}
                    listing={l}
                    now={now}
                    saved={savedIds.includes(l.id)}
                    compared={compareIds.includes(l.id)}
                    compareFull={compareIds.length >= MAX_COMPARE}
                    onCompare={() => setCompareIds((ids) => toggleComparison(ids, l.id))}
                    onSave={() => onSave(l.id)}
                    onOpen={(enquiry) => onOpen(l, enquiry)}
                  />
                ))}
              </div>
              <div className="load-more">
                <span>
                  Showing {Math.min(visibleCount, results.length)} of {results.length}
                </span>
                {visibleCount < results.length && (
                  <button className="secondary-button" onClick={() => setVisibleCount((n) => n + 9)}>
                    Load more listings
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="empty-results">
              <Search size={32} />
              <h3>{filters.savedOnly ? "No saved matches" : "No matching listings"}</h3>
              <p>
                {filters.savedOnly
                  ? "Save a business using the bookmark button, or remove your other filters."
                  : "Try another keyword, broaden your price or MOQ range, or clear your filters."}
              </p>
              <button className="primary-button" onClick={resetAll}>
                Browse all businesses
              </button>
            </div>
          )}
        </div>
      </div>

      {compareOpen && <CompareDialog businesses={comparedBusinesses} onClose={() => setCompareOpen(false)} />}
    </section>
  );
}
