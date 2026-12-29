import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  Grid2X2,
  Globe2,
  GalleryHorizontalEnd,
  Info,
  MapPin,
  Search,
  Tag,
  TrendingUp,
  X,
} from "lucide-react";
import Globe from "./Globe";
import SectorStage from "./SectorStage";
import { sectors } from "../data/sectors";

import { popularCategories } from "../data/categories";
import {
  cities,
  getSearchSuggestions,
  MAX_QUERY_LENGTH,
  popularSearches,
  type BusinessType,
  type DirectoryCategory,
  type SearchSuggestion,
} from "../data/marketplace";

type Props = {
  scene: number;
  onScene: (index: number) => void;
  query: string;
  setQuery: (query: string) => void;
  city: string;
  setCity: (value: string) => void;
  recentSearches: string[];
  onClearRecent: () => void;
  onSearch: (overrideQuery?: string) => void;
  onApplySuggestion: (payload: {
    query: string;
    category?: DirectoryCategory;
    type?: BusinessType;
  }) => void;
  onOpenBusiness: (listingId: string) => void;
  onCategory: (category: DirectoryCategory) => void;
  onBrowseCategories: () => void;
};

export default function Hero({
  scene,
  onScene,
  query,
  setQuery,
  city,
  setCity,
  recentSearches,
  onClearRecent,
  onSearch,
  onApplySuggestion,
  onOpenBusiness,
  onCategory,
  onBrowseCategories,
}: Props) {
  const [globe, setGlobe] = useState(false);
  const palette = sectors[scene];
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchInput = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: Event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setPanelOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, []);

  const suggestions = useMemo(() => getSearchSuggestions(query, city), [query, city]);
  const showAutocomplete = panelOpen && Boolean(query.trim()) && suggestions.length > 0;
  const showDiscovery = panelOpen && !query.trim();

  useEffect(() => {
    if (showAutocomplete && activeIndex >= 0) {
      document
        .getElementById(`suggestion-${activeIndex}`)
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [showAutocomplete, activeIndex]);

  function selectSuggestion(item: SearchSuggestion) {
    setPanelOpen(false);
    setActiveIndex(-1);
    if (item.kind === "business" && item.listingId) {
      onOpenBusiness(item.listingId);
      return;
    }
    onApplySuggestion({
      query: item.query,
      category: item.kind === "product" ? undefined : item.category,
      type: item.type,
    });
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!showAutocomplete) {
      if (event.key === "Escape") setPanelOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((idx) => (idx + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((idx) => (idx <= 0 ? suggestions.length - 1 : idx - 1));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      // Dismiss suggestions without triggering the search input's native clear.
      event.preventDefault();
      setPanelOpen(false);
      setActiveIndex(-1);
    }
  }

  function SuggestionIcon({ kind }: { kind: SearchSuggestion["kind"] }) {
    if (kind === "category") return <Grid2X2 size={15} aria-hidden="true" />;
    if (kind === "supplier_type") return <Building2 size={15} aria-hidden="true" />;
    if (kind === "business") return <Building2 size={15} aria-hidden="true" />;
    return <Tag size={15} aria-hidden="true" />;
  }

  return (
    <>
      <section className={globe ? "hero globe-view" : "hero"} id="market" data-scene={palette.word}>
        <div className="copy">
          <div className="hero-topline">
            <small className="hero-disclosure">Demo · Fictional listings</small>
          </div>
          <h1 aria-label="ZONE Marketplace">
            <span className="hero-zone">ZONE</span>
            <span className="hero-name">
              Marketplace
              <svg aria-hidden="true" viewBox="0 0 220 20" fill="none">
                <path
                  d="M3 16Q92 -2 216 8Q162 5 95 15"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
          <p>Find local shops, suppliers and services across India.</p>

          <div className="hero-search-controls" ref={wrapRef}>
            <form
              className="hero-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                setPanelOpen(false);
                setActiveIndex(-1);
                onSearch();
              }}
            >
              <label className="hero-city">
                <MapPin size={18} aria-hidden="true" />
                <select
                  aria-label="Search city"
                  value={city}
                  onFocus={() => {
                    setPanelOpen(false);
                    setActiveIndex(-1);
                  }}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">All India</option>
                  {cities.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
                <ChevronDown size={15} aria-hidden="true" />
              </label>
              <input
                ref={searchInput}
                type="search"
                maxLength={MAX_QUERY_LENGTH}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPanelOpen(true);
                  setActiveIndex(-1);
                }}
                onFocus={() => setPanelOpen(true)}
                onClick={() => setPanelOpen(true)}
                onKeyDown={handleKeyDown}
                aria-label="Search marketplace"
                aria-expanded={showAutocomplete || showDiscovery}
                aria-controls={showAutocomplete || showDiscovery ? "hero-search-panel" : undefined}
                aria-activedescendant={
                  showAutocomplete && activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined
                }
                aria-autocomplete="list"
                autoComplete="off"
                placeholder="Try “cotton fabric”"
              />
              {query && (
                <button
                  type="button"
                  className="hero-search-clear"
                  aria-label="Clear search query"
                  onClick={() => {
                    searchInput.current?.focus();
                    setQuery("");
                    setActiveIndex(-1);
                    setPanelOpen(true);
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
              <button className="hero-search-submit" type="submit" aria-label="Search">
                <Search size={21} aria-hidden="true" />
              </button>
            </form>

            {(showAutocomplete || showDiscovery) && (
              <div
                id="hero-search-panel"
                className="search-dropdown"
                role={showAutocomplete ? "listbox" : "region"}
                aria-label={showAutocomplete ? "Search suggestions" : "Recent and popular searches"}
              >
                {showAutocomplete && (
                  <div className="search-dropdown-group">
                    <span className="search-dropdown-label">
                      <Search size={12} aria-hidden="true" /> Suggestions
                    </span>
                    {suggestions.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        id={`suggestion-${idx}`}
                        role="option"
                        aria-selected={idx === activeIndex}
                        className={`search-suggestion-item ${idx === activeIndex ? "is-active" : ""}`}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => selectSuggestion(item)}
                      >
                        <span className="suggestion-icon">
                          <SuggestionIcon kind={item.kind} />
                        </span>
                        <span className="suggestion-copy">
                          <strong>{item.label}</strong>
                          <span>{item.subtitle}</span>
                        </span>
                        <ArrowRight size={14} className="suggestion-arrow" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}

                {showDiscovery && (
                  <>
                    {recentSearches.length > 0 && (
                      <div className="search-dropdown-group">
                        <div className="search-dropdown-header">
                          <span className="search-dropdown-label">
                            <Clock size={12} aria-hidden="true" /> Recent searches
                          </span>
                          <button
                            type="button"
                            className="search-clear-recent"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={onClearRecent}
                          >
                            Clear
                          </button>
                        </div>
                        <div className="search-chip-list">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              className="search-chip is-recent"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setPanelOpen(false);
                                setQuery(term);
                                onSearch(term);
                              }}
                            >
                              <Clock size={12} aria-hidden="true" /> {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="search-dropdown-group">
                      <span className="search-dropdown-label">
                        <TrendingUp size={12} aria-hidden="true" /> Popular product searches
                      </span>
                      <div className="search-chip-list">
                        {popularSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            className="search-chip"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setPanelOpen(false);
                              setQuery(term);
                              onSearch(term);
                            }}
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="hero-popular-row">
            <span className="popular-label">Popular:</span>
            {popularCategories.map((category) => (
              <button key={category} type="button" onClick={() => onCategory(category)}>
                {category}
              </button>
            ))}
          </div>
        </div>
        {globe ? (
          <Globe tone={palette.colour} onSearch={onCategory} />
        ) : (
          <SectorStage scene={scene} onScene={onScene} onCategory={onCategory} />
        )}
        <button type="button" className="globe-toggle" onClick={() => setGlobe(!globe)}>
          {globe ? (
            <GalleryHorizontalEnd size={16} aria-hidden="true" />
          ) : (
            <Globe2 size={16} aria-hidden="true" />
          )}
          {globe ? "Back to showcase" : "Explore globe"}
        </button>
        <div className="hero-actions">
          <button type="button" className="browse-categories-btn" onClick={onBrowseCategories}>
            <Grid2X2 size={17} aria-hidden="true" />
            Browse Categories
          </button>
          <a className="hero-requirement-link" href="#requirements">
            Have a specific requirement? <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
      <div className="demo-notice" role="note">
        <strong>
          <Info size={20} aria-hidden="true" /> Marketplace demo
        </strong>
        <span>Businesses, ratings and prices are fictional. Enquiries stay on this device.</span>
      </div>
    </>
  );
}
