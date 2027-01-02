import { exploreWindow } from "./exploreWindow";
import SketchWord from "./SketchWord";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Clock,
  Grid2X2,
  Info,
  MapPin,
  Search,
  Tag,
  TrendingUp,
  X,
} from "lucide-react";
import HeroMotion from "./HeroMotion";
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

export type SearchProps = {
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
};

type WindowProps = {
  scene: number;
  onScene: (index: number) => void;
  onCategory: (category: DirectoryCategory) => void;
  onBrowseCategories: () => void;
};

function SearchBox({
  query,
  setQuery,
  city,
  setCity,
  recentSearches,
  onClearRecent,
  onSearch,
  onApplySuggestion,
  onOpenBusiness,
}: SearchProps) {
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
        .getElementById(`hero-suggestion-${activeIndex}`)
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
          role="combobox"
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
          aria-expanded={showAutocomplete}
          aria-controls={
            showAutocomplete ? "hero-search-panel" : undefined
          }
          aria-activedescendant={
            showAutocomplete && activeIndex >= 0 ? `hero-suggestion-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          autoComplete="off"
          placeholder="Search shops, products or services"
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
          <Search size={25} aria-hidden="true" />
        </button>
      </form>

      {(showAutocomplete || showDiscovery) && (
        <div
          id="hero-search-panel"
          className="search-dropdown"
          role={showAutocomplete ? "listbox" : "region"}
          aria-label={
            showAutocomplete ? "Search suggestions" : "Recent and popular searches"
          }
        >
          {showAutocomplete && (
            <div className="search-dropdown-group">
              <span className="search-dropdown-label" aria-hidden="true">
                <Search size={12} aria-hidden="true" /> Suggestions
              </span>
              {suggestions.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  id={`hero-suggestion-${idx}`}
                  role="option"
                  tabIndex={-1}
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

  );
}

const descriptions = [
  "From headphones to home speakers, find a shop",
  "From crispy dosas to family meals, find a restaurant",
  "From cotton fabrics to ready-made clothing, find a supplier",
  "From fresh fruit to pantry staples, find a grocer",
  "From bouquets to custom hampers, find a gift shop",
];

export default function Hero({ scene, onScene, onCategory, ...props }: SearchProps & Omit<WindowProps, "onBrowseCategories">) {
  const palette = sectors[scene];
  return (
    <>
      <section className="hero discovery" id="market">
        <HeroMotion />
        <div className="search-copy">
          <h1 aria-label="ZONE Marketplace">Find your <SketchWord mark="local">local</SketchWord><br /><SketchWord mark="favourites">favourites.</SketchWord></h1>
          <SearchBox {...props} />
          <small className="hero-disclosure">Demo · Fictional listings</small>
        </div>
        <a href="#window" className="explore-down"><ArrowDown size={20} /> Scroll to explore</a>
      </section>
      <SectorStage scene={scene} onScene={onScene} city={props.city}>
        <div className="copy">
          <small>The ZONE Window</small>
          <h2><SketchWord key={palette.word} mark="window">{palette.name}</SketchWord></h2>
          <p>{descriptions[scene]} {props.city ? "in " + props.city : "near you"}.</p>
          <button className="window-action" type="button" onClick={() => exploreWindow(() => onCategory(palette.category))}>
            Explore {palette.name.toLowerCase()} <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </SectorStage>
    </>
  );
}

export function Shortcuts({ onCategory, onBrowseCategories }: Pick<WindowProps, "onCategory" | "onBrowseCategories">) {
  return (
    <>
      <div className="hero-shortcuts">
        <div className="hero-popular-row">
          <span className="popular-label">Popular:</span>
          {popularCategories.map((category) => (
            <button key={category} type="button" onClick={() => onCategory(category)}>
              {category}
            </button>
          ))}
        </div>
        <div className="hero-actions">
          <button type="button" className="browse-categories-btn" onClick={onBrowseCategories}>
            <Grid2X2 size={17} aria-hidden="true" />
            Browse Categories
          </button>
          <a className="hero-requirement-link" href="#requirements">
            Have a specific requirement? <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="demo-notice" role="note">
        <strong>
          <Info size={20} aria-hidden="true" /> How it works
        </strong>
        <span>Find local shops, suppliers and services across India.</span>
        <span>Enquiries stay on this device.</span>
      </div>
    </>
  );
}
