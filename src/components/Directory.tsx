import SketchWord from "./SketchWord";
import { depthRef } from "./pageMotion";
import { ArrowUpRight, ChevronDown, Clock, Filter, Search, SlidersHorizontal, Star, Truck, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  availabilityLabels,
  businessTypes,
  cities,
  commonPriceUnit,
  priceUnits,
  directoryCategories,
  filterListings,
  groupBranches,
  listings,
  MAX_COMPARE,
  MAX_QUERY_LENGTH,
  tidyQuery,
  toggleComparison,
  type AvailabilityStatus,
  type DirectoryCategory,
  type Filters,
  type Listing,
} from "../data/marketplace";
import { objectImage } from "../data/artwork";
import CompareDialog from "./CompareDialog";
import ListingCard from "./ListingCard";
import ComparisonTray, { type Flight } from "./ComparisonTray";

export function CategoryGrid({ category, city, onCategory }: { category: string; city: string; onCategory: (name: DirectoryCategory) => void }) {
  const shelf = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = shelf.current!;
    const grid = section.querySelector<HTMLElement>(".category-grid")!;
    // Watch the stationary grid, not the moving buttons. Separate entry and
    // exit thresholds prevent tiny reversals from restarting a drop.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const fraction = entry.intersectionRatio;
        if (fraction <= 0.01) {
          section.classList.remove("arrived", "settled");
        }
        if (section.classList.contains("arrived")) continue;
        section.classList.toggle("waiting", fraction < 0.12);
        if (fraction >= 0.12) {
          const tiles = grid.querySelectorAll<HTMLElement>(".category-tile");
          const distances = Array.from(tiles, tile => tile.offsetTop + tile.offsetHeight);
          const bottom = Math.max(...distances);
          // Land the lowest row first, even when mobile wrapping changes the rows.
          tiles.forEach((tile, i) => {
            const distance = distances[i];
            tile.style.setProperty("--fall", -distance + "px");
            tile.style.setProperty("--delay", ((1 - distance / bottom) * 970 + i % 5 * 38) + "ms");
          });
          section.classList.toggle("settled", !!grid.querySelector(":focus-visible"));
          section.classList.add("arrived");
        }
      }
    }, { threshold: [0.01, 0.12] });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={shelf} className="directory-section" id="categories">
      <div className="category-heading">
        <small>{directoryCategories.length} categories{city && " · " + city}</small>
        <h2><SketchWord mark="what">What</SketchWord> are you <SketchWord mark="looking">looking for?</SketchWord></h2>
      </div>
      <div className="category-grid" onFocus={event => {
        if (event.target.matches(":focus-visible")) shelf.current?.classList.add("settled");
      }}>
        {directoryCategories.map((cat) => (
          <button
            ref={depthRef} className={`category-tile ${category === cat.name ? "active" : ""}`}
            key={cat.name}
            onClick={() => onCategory(cat.name)}
            aria-pressed={category === cat.name}
          >
            <img className="category-object" src={objectImage(cat.icon)} alt="" width="114" height="100" loading="lazy" />
            <strong>{cat.name}</strong><ArrowUpRight size={19} />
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
  now, visibleCount, setVisibleCount,
  filtersOpen, setFiltersOpen,
  filters,
  setFilters,
  savedIds,
  onSave,
  onOpen,
  onReset,
  onSearchSubmit,
  branchIds,
  onBranch,
  compareIds,
  setCompareIds,
}: {
  now: Date;
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  filtersOpen: boolean;
  setFiltersOpen: (open: boolean) => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
  savedIds: string[];
  onSave: (id: string) => void;
  onOpen: (listing: Listing, enquiry: boolean) => void;
  onReset: () => void;
  branchIds: Record<string, string>;
  onBranch: (name: string, id: string) => void;
  compareIds: string[];
  setCompareIds: React.Dispatch<React.SetStateAction<string[]>>;
  onSearchSubmit?: (query: string) => void;
}) {
  const [localQuery, setLocalQuery] = useState(filters.query);
  const flight = useRef<Flight | null>(null);
  const toggle = (id: string, photo?: HTMLImageElement | null) => {
    if (photo?.naturalWidth && !compareIds.includes(id) && compareIds.length < MAX_COMPARE) {
      flight.current = { id, src: photo.currentSrc, from: photo.getBoundingClientRect() };
    }
    setCompareIds(ids => toggleComparison(ids, id));
  };
  const [compareOpen, setCompareOpen] = useState(false);
  const comparedBusinesses = compareIds.flatMap((id) => listings.filter((l) => l.id === id));

  useEffect(() => {
    setLocalQuery(filters.query);
  }, [filters.query]);

  const results = useMemo(() => filterListings(filters, savedIds, now), [filters, savedIds, now]);
  const unit = commonPriceUnit(results);
  const groups = useMemo(() => groupBranches(results), [results]);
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
    filters.priceUnit,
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
          <p className="listing-demo">Marketplace demo. Businesses, ratings and prices are fictional.</p>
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

          <SelectField label="Price unit" value={filters.priceUnit} empty="All units"
            options={priceUnits.map(value => ({ value, label: `Per ${value}` }))}
            onChange={priceUnit => update({ priceUnit })} />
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
        </aside>

        <div className="results-main">
          <div className="results-toolbar">
            <div className="branch-count">
              <span role="status" className="result-count">
                <strong>{groups.length}</strong> {groups.length === 1 ? "business" : "businesses"}
                {filters.query && <> for “{filters.query}”</>}
              </span>
            </div>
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
                <option value="price_asc" disabled={!unit}>{unit ? "Price: Low to High" : "Price ↑ · filter by unit"}</option>
                <option value="price_desc" disabled={!unit}>{unit ? "Price: High to Low" : "Price ↓ · filter by unit"}</option>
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
              {filters.priceUnit && (
                <button aria-label="Remove price unit" onClick={() => update({ priceUnit: "" })}>
                  Per {filters.priceUnit} <X size={13} />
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

          {groups.length ? (
            <>
              <div className="listing-grid">
                {groups.slice(0, visibleCount).map(({name, branches}) => {
                  const listing = branches.find(item => item.id === branchIds[name]) ?? branches[0];
                  return <ListingCard
                    key={name}
                    listing={listing}
                    branches={branches}
                    onBranch={(id) => onBranch(name, id)}
                    now={now}
                    saved={savedIds.includes(listing.id)}
                    compared={compareIds.includes(listing.id)}
                    compareFull={compareIds.length >= MAX_COMPARE}
                    onCompare={(photo) => toggle(listing.id, photo)}
                    onSave={() => onSave(listing.id)}
                    onOpen={(enquiry) => onOpen(listing, enquiry)}
                  />;
                })}
              </div>
              <div className="load-more">
                <span>
                  Showing {Math.min(visibleCount, groups.length)} of {groups.length} {groups.length === 1 ? "business" : "businesses"}
                </span>
                {visibleCount < groups.length && (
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

      {compareIds.length > 0 && (
        <ComparisonTray items={comparedBusinesses} flight={flight} remove={toggle}
          clear={() => setCompareIds([])} compare={() => setCompareOpen(true)} />
      )}
      {compareOpen && <CompareDialog businesses={comparedBusinesses} onClose={() => setCompareOpen(false)} />}
    </section>
  );
}
