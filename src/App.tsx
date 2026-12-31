import { flushSync } from "react-dom";
import { useState, useEffect, useCallback, type CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { sectors } from "./data/sectors";
import Navbar from "./components/Navbar";
import LocalPicks from "./components/LocalPicks";
import Hero, { Shortcuts, type SearchProps } from "./components/Hero";
import Footer from "./components/Footer";
import StorySection from "./components/StorySection";
import ZoneCoins from "./components/ZoneCoins";
import RequirementFinder, {
  initialRequirementState,
  type RequirementFinderState,
} from "./components/RequirementFinder";
import BusinessDetailPage from "./components/BusinessDetailPage";
import { stories } from "./data/stories";
import { CategoryGrid, Directory } from "./components/Directory";
import {
  getListingById,
  initialFilters,
  listings,
  tidyQuery,
  toggleComparison,
  type BusinessType,
  type DirectoryCategory,
  type Filters,
  type Listing,
  type Requirement,
} from "./data/marketplace";
import {
  clearRecentSearches,
  readRecentSearches,
  readSavedIds,
  recordRecentSearch,
  writeSavedIds,
} from "./utils/storage";

function readSaved() {
  try {
    return readSavedIds(
      window.localStorage,
      listings.map((l) => l.id),
    );
  } catch {
    return { ids: [], available: false };
  }
}

function readRecents() {
  try {
    return readRecentSearches(window.localStorage);
  } catch {
    return [];
  }
}

function readBusinessIdFromUrl(): string | null {
  try {
    return new URLSearchParams(window.location.search).get("business");
  } catch {
    return null;
  }
}

function writeBusinessUrl(id: string | null, enquiry = false, hash?: string) {
  try {
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set("business", id);
      if (enquiry) url.searchParams.set("section", "enquiry");
      else url.searchParams.delete("section");
    } else {
      url.searchParams.delete("business");
      url.searchParams.delete("section");
    }
    if (hash !== undefined) url.hash = hash;
    window.history.pushState({ businessId: id }, "", url.toString());
  } catch {
    /* ignore restricted history API */
  }
}

export default function App() {
  const [scene, setScene] = useState(0);
  const palette = sectors[scene];
  const [branchIds, setBranchIds] = useState<Record<string, string>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [saved, setSaved] = useState(readSaved);
  const [recentSearches, setRecentSearches] = useState<string[]>(readRecents);
  const savedIds = saved.ids;

  const [activeBusinessId, setActiveBusinessId] = useState<string | null>(readBusinessIdFromUrl);
  const [detailEnquiry, setDetailEnquiry] = useState<boolean>(() => {
    try {
      return new URLSearchParams(window.location.search).get("section") === "enquiry";
    } catch {
      return false;
    }
  });
  const [activeRequirement, setActiveRequirement] = useState<Requirement | null>(null);
  const [requirementState, setRequirementState] =
    useState<RequirementFinderState>(initialRequirementState);
  const [detailRequirement, setDetailRequirement] = useState<Requirement | undefined>(undefined);

  const activeListing = getListingById(activeBusinessId);

  useEffect(() => {
    let available = false;
    try {
      available = writeSavedIds(window.localStorage, savedIds);
    } catch {
      /* browser blocked access */
    }
    setSaved((current) => (current.available === available ? current : { ...current, available }));
  }, [savedIds]);

  // The marketplace mounts client-side, after the browser's initial anchor lookup.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || readBusinessIdFromUrl()) return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === hash && window.scrollY === 0) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function onPopState() {
      const nextId = readBusinessIdFromUrl();
      setActiveBusinessId(nextId);
      try {
        setDetailEnquiry(new URLSearchParams(window.location.search).get("section") === "enquiry");
      } catch {
        setDetailEnquiry(false);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const rememberSearch = useCallback((raw: string) => {
    const clean = tidyQuery(raw);
    if (!clean) return;
    try {
      setRecentSearches(recordRecentSearch(window.localStorage, clean));
    } catch {
      setRecentSearches((prev) =>
        [clean, ...prev.filter((i) => i.toLowerCase() !== clean.toLowerCase())].slice(0, 6),
      );
    }
  }, []);

  function clearRecents() {
    try {
      clearRecentSearches(window.localStorage);
    } catch {
      /* ignore */
    }
    setRecentSearches([]);
  }

  function scrollToElement(id: string) {
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    });
  }

  function scrollResults() {
    scrollToElement("listings");
  }

  function browseLocal(location: string, expand: boolean) {
    const showDirectory = () => {
      flushSync(() => {
        setFiltersOpen(expand);
        changeFilters({ ...initialFilters, city: location });
      });
      const directory = document.getElementById("listings");
      directory?.scrollIntoView({ block: "start", behavior: "instant" });
      directory?.querySelector<HTMLElement>(expand ? ".mobile-filter-toggle" : "h2")?.focus({ preventScroll: true });
    };
    if (document.startViewTransition && CSS.supports("selector(:active-view-transition-type(browse))") &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition({ types: ["browse"], update: showDirectory });
    } else {
      showDirectory();
    }
  }

  function changeFilters(next: Filters) {
    const clean = { ...next, query: tidyQuery(next.query), locality: next.city ? next.locality : "" };
    if (clean.sort !== filters.sort) setBranchIds({});
    setFilters(clean);
    setQuery(clean.query);
    setCity(clean.city);
    setActiveRequirement((current) =>
      current &&
      current.product === clean.query &&
      current.city === clean.city &&
      current.category === clean.category
        ? current
        : null,
    );
  }

  function search(overrideQuery?: string) {
    const target = tidyQuery(overrideQuery ?? query);
    if (target) rememberSearch(target);
    changeFilters({ ...initialFilters, query: target, city });
    scrollResults();
  }

  function applySuggestion(payload: {
    query: string;
    category?: DirectoryCategory;
    type?: BusinessType;
  }) {
    const clean = tidyQuery(payload.query);
    if (clean) rememberSearch(clean);
    changeFilters({
      ...initialFilters,
      query: clean,
      city,
      category: payload.category ?? "",
      type: payload.type ?? "",
    });
    scrollResults();
  }

  function chooseCategory(category: DirectoryCategory) {
    setActiveBusinessId(null);
    writeBusinessUrl(null);
    changeFilters({ ...initialFilters, category, city });
    scrollResults();
  }

  function navigateHome(hash?: string) {
    const targetId = hash?.replace(/^#/, "") || "";
    if (activeBusinessId) {
      setActiveBusinessId(null);
      setDetailEnquiry(false);
      writeBusinessUrl(null, false, hash);
      if (targetId) scrollToElement(targetId);
      else window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (targetId) scrollToElement(targetId);
  }

  function showSaved() {
    setActiveBusinessId(null);
    setDetailEnquiry(false);
    writeBusinessUrl(null);
    changeFilters({ ...initialFilters, savedOnly: true });
    window.setTimeout(scrollResults, 40);
  }

  function toggleSaved(id: string) {
    setSaved((current) => ({
      ...current,
      ids: current.ids.includes(id) ? current.ids.filter((v) => v !== id) : [...current.ids, id],
    }));
  }

  function openBusiness(listing: Listing | string, enquiry = false, requirement?: Requirement) {
    const id = typeof listing === "string" ? listing : listing.id;
    setDetailEnquiry(enquiry);
    setDetailRequirement(requirement ?? (enquiry ? (activeRequirement ?? undefined) : undefined));
    setActiveBusinessId(id);
    writeBusinessUrl(id, enquiry);
  }

  function backToDirectory() {
    setActiveBusinessId(null);
    setDetailEnquiry(false);
    setDetailRequirement(undefined);
    writeBusinessUrl(null);
    window.setTimeout(() => scrollToElement("listings"), 40);
  }

  const searchProps: SearchProps = {
    query, setQuery, city, recentSearches,
    setCity(next) {
      setCity(next);
      setFilters({ ...filters, city: next, locality: "" });
      setActiveRequirement(null);
    },
    onClearRecent: clearRecents,
    onSearch: search,
    onApplySuggestion: applySuggestion,
    onOpenBusiness: (id) => openBusiness(id),
  };

  const showingDetail = Boolean(activeBusinessId);

  return (
    <div
      className="market"
      data-palette={palette.word}
      style={{ "--base": palette.colour, "--light": palette.light } as CSSProperties}
    >
      <Navbar
        savedCount={savedIds.length}
        onSaved={showSaved}
        onNavigateHome={showingDetail ? navigateHome : undefined}
      />
      <main className="marketplace-main">
        {showingDetail ? (
          activeListing ? (
            <BusinessDetailPage
              key={activeListing.id}
              listing={activeListing}
              saved={savedIds.includes(activeListing.id)}
              initialFocusEnquiry={detailEnquiry}
              initialRequirement={detailRequirement}
              onBack={backToDirectory}
              onSave={() => toggleSaved(activeListing.id)}
              onSelectCategory={chooseCategory}
              onOpenRelated={(related) => openBusiness(related, false)}
            />
          ) : (
            <section className="detail-not-found">
              <h1>Business not found</h1>
              <p>
                We could not find a demo listing matching “{activeBusinessId}”. It may have been removed
                or the URL may be incomplete.
              </p>
              <button type="button" className="primary-button" onClick={backToDirectory}>
                <ArrowLeft size={16} aria-hidden="true" /> Return to marketplace
              </button>
            </section>
          )
        ) : (
          <>
            <Hero {...searchProps} scene={scene} onScene={setScene} onCategory={chooseCategory} />
            <div className="marketplace-directory">
              {!saved.available && (
                <p className="storage-notice" role="alert">
                  Browser storage is unavailable. Bookmarks work for this session but will not persist
                  after refresh.
                </p>
              )}
              <LocalPicks city={city} saved={savedIds} compared={compareIds}
                onOpen={openBusiness} onSave={toggleSaved}
                onCompare={id => setCompareIds(ids => toggleComparison(ids, id))}
                onBrowse={browseLocal}
              />
              <ZoneCoins />
              <CategoryGrid city={city} category={filters.category} onCategory={chooseCategory} />
              <Shortcuts onCategory={chooseCategory} onBrowseCategories={() => scrollToElement("categories")} />
              <RequirementFinder
                state={requirementState}
                setState={setRequirementState}
                onEnquire={(listing, requirement) => openBusiness(listing, true, requirement)}
                onOpenBusiness={(listing) => openBusiness(listing, false)}
                onViewAll={(requirement) => {
                  changeFilters({
                    ...initialFilters,
                    query: requirement.product,
                    city: requirement.city,
                    category: requirement.category,
                    sort: "rating",
                  });
                  setActiveRequirement(requirement);
                  scrollResults();
                }}
              />
              <Directory
                filtersOpen={filtersOpen}
                setFiltersOpen={setFiltersOpen}
                branchIds={branchIds}
                onBranch={(name, id) => setBranchIds(current => ({ ...current, [name]: id }))}
                compareIds={compareIds}
                setCompareIds={setCompareIds}
                filters={filters}
                setFilters={changeFilters}
                savedIds={savedIds}
                onSave={toggleSaved}
                onOpen={(listing, enquiry) => openBusiness(listing, enquiry)}
                onReset={() => changeFilters(initialFilters)}
                onSearchSubmit={rememberSearch}
              />
            </div>
            <div id="about-marketplace" className="marketplace-vision">
              {stories.map((story) => (
                <StorySection key={story.index} story={story} palette={palette} />
              ))}

            </div>
          </>
        )}
      </main>
      <Footer onNavigate={showingDetail ? navigateHome : undefined} />
    </div>
  );
}
