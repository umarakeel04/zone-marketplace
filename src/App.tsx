import { useState, useEffect, useCallback, type CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { sectors } from "./data/sectors";
import LocalPicks from "./components/LocalPicks";
import Navbar from "./components/Navbar";
import Hero, { Shortcuts, type SearchProps } from "./components/Hero";
import Footer from "./components/Footer";
import PageHead from "./components/PageHead";
import About from "./components/About";
import EnquiryHistory from "./components/EnquiryHistory";
import { businessFromUrl, businessPath, directoryUrl, readFilters } from "./utils/navigation";
import ZoneCoins from "./components/ZoneCoins";
import RequirementFinder, {
  initialRequirementState,
  type RequirementFinderState,
} from "./components/RequirementFinder";
import BusinessDetailPage from "./components/BusinessDetailPage";

import { CategoryGrid, Directory } from "./components/Directory";
import {
  getListingById,
  commonPriceUnit,
  filterListings,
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

type PageProps = { initialBusiness?: string; generatedAt: number };

export default function App({ initialBusiness, generatedAt }: PageProps) {
  const [now, setNow] = useState(() => new Date(generatedAt));
  const [ready, setReady] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [restorePosition, setRestorePosition] = useState<{ top: number; picksLeft: number } | null>(null);
  const [scene, setScene] = useState(0);
  const palette = sectors[scene];
  const [branchIds, setBranchIds] = useState<Record<string, string>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [saved, setSaved] = useState<ReturnType<typeof readSaved>>({ ids: [], available: true });
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const savedIds = saved.ids;
  const [activeBusinessId, setActiveBusinessId] = useState<string | null>(initialBusiness ?? null);
  const [detailEnquiry, setDetailEnquiry] = useState(false);
  const [activeRequirement, setActiveRequirement] = useState<Requirement | null>(null);
  const [requirementState, setRequirementState] =
    useState<RequirementFinderState>(initialRequirementState);
  const [detailRequirement, setDetailRequirement] = useState<Requirement | undefined>(undefined);

  const activeListing = getListingById(activeBusinessId);

  useEffect(() => {
    if (!ready) return;
    let available = false;
    try {
      available = writeSavedIds(window.localStorage, savedIds);
    } catch {
      /* browser blocked access */
    }
    setSaved((current) => (current.available === available ? current : { ...current, available }));
  }, [savedIds, ready]);

  useEffect(() => {
    // Hydrate from the same data as the static export before reading this device.
    setSaved(readSaved());
    setRecentSearches(readRecents());
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    function readLocation(event?: PopStateEvent) {
      // In-page anchor jumps keep the current filters, form drafts and loaded cards.
      if (event && !event.state && location.hash && !businessFromUrl(new URL(location.href))) return;
      const url = new URL(location.href);
      const id = businessFromUrl(url);
      setActiveBusinessId(id);
      setDetailEnquiry(url.searchParams.get("section") === "enquiry");
      if (id) return;
      const next = readFilters(url.searchParams);
      setFilters(next);
      setQuery(next.query);
      setCity(next.city);
      const state = history.state;
      setVisibleCount(state?.zoneCount ?? 9);
      setBranchIds(state?.zoneBranches ?? {});
      if (typeof state?.zoneY === "number") {
        setRestorePosition({ top: state.zoneY, picksLeft: state.zonePicksLeft ?? 0 });
      } else if (url.hash) scrollToElement(url.hash.slice(1));
      else if (next.query || next.category || next.city || next.savedOnly) scrollToElement("listings");
    }
    readLocation();
    setReady(true);
    window.addEventListener("popstate", readLocation);
    return () => {
      history.scrollRestoration = previous;
      window.clearInterval(timer);
      window.removeEventListener("popstate", readLocation);
    };
  }, []);

  useEffect(() => {
    if (!ready || activeBusinessId) return;
    if (filters.sort.startsWith("price_") && !commonPriceUnit(filterListings(filters, savedIds, now))) {
      setFilters(current => ({ ...current, sort: "recommended" }));
      return;
    }
    const url = directoryUrl(filters);
    if (url.href !== location.href) history.replaceState({}, "", url);
  }, [filters, ready, activeBusinessId, savedIds, now]);

  useEffect(() => {
    if (!restorePosition || activeBusinessId) return;
    const frame = requestAnimationFrame(() => {
      document.querySelector(".picks-grid")?.scrollTo({ left: restorePosition.picksLeft, behavior: "instant" });
      window.scrollTo({ top: restorePosition.top, behavior: "instant" });
      setRestorePosition(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [restorePosition, activeBusinessId]);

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

  function changeFilters(next: Filters) {
    const clean = { ...next, query: tidyQuery(next.query), locality: next.city ? next.locality : "" };
    const url = directoryUrl(clean, "#listings");
    if (activeBusinessId) history.pushState({}, "", url);
    else if (url.href !== location.href) history.replaceState({}, "", url);
    if (clean.sort !== filters.sort) setBranchIds({});
    setVisibleCount(9);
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

  function chooseCategory(category: DirectoryCategory, scroll = true) {
    setActiveBusinessId(null);
    changeFilters({ ...initialFilters, category, city });
    if (scroll) scrollResults();
  }

  function navigateHome(hash?: string) {
    const targetId = hash?.replace(/^#/, "") || "";
    if (activeBusinessId) {
      setActiveBusinessId(null);
      setDetailEnquiry(false);
      history.pushState({}, "", directoryUrl(filters, hash ?? ""));
      if (targetId) scrollToElement(targetId);
      else window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (targetId) scrollToElement(targetId);
  }

  function showSaved() {
    setActiveBusinessId(null);
    setDetailEnquiry(false);
    changeFilters({ ...initialFilters, savedOnly: true });
    scrollResults();
  }

  function toggleSaved(id: string) {
    setSaved((current) => ({
      ...current,
      ids: current.ids.includes(id) ? current.ids.filter((v) => v !== id) : [...current.ids, id],
    }));
  }

  function openBusiness(listing: Listing | string, enquiry = false, requirement?: Requirement) {
    const target = typeof listing === "string" ? getListingById(listing) : listing;
    if (!target) return;
    const id = target.id;
    if (!activeBusinessId) {
      history.replaceState({
        zoneY: window.scrollY,
        zonePicksLeft: document.querySelector(".picks-grid")?.scrollLeft,
        zoneCount: visibleCount,
        zoneBranches: branchIds,
      }, "", directoryUrl(filters));
    }
    history.pushState({ fromDirectory: !activeBusinessId }, "", businessPath(target) + (enquiry ? "?section=enquiry" : ""));
    setDetailEnquiry(enquiry);
    setDetailRequirement(requirement ?? (enquiry ? (activeRequirement ?? undefined) : undefined));
    setActiveBusinessId(id);
  }

  function backToDirectory() {
    if (history.state?.fromDirectory) {
      history.back();
      return;
    }
    setActiveBusinessId(null);
    setDetailEnquiry(false);
    setDetailRequirement(undefined);
    history.pushState({}, "", directoryUrl(filters, "#listings"));
    scrollToElement("listings");
  }

  const searchProps: SearchProps = {
    query, setQuery, city, recentSearches,
    setCity(next) {
      setCity(next);
      setVisibleCount(9);
      setFilters({ ...filters, city: next, locality: "" });
      setActiveRequirement(null);
    },
    onClearRecent: clearRecents,
    onSearch: search,
    onApplySuggestion: applySuggestion,
    onOpenBusiness: (id) => openBusiness(id),
  };

  const showingDetail = Boolean(activeBusinessId);
  const historyProps = historyOpen ? { onClose: () => setHistoryOpen(false), onOpen: openBusiness } : null;

  return (
    <div
      className="market"
      data-palette={palette.word}
      style={{ "--base": palette.colour, "--light": palette.light } as CSSProperties}
    >
      <PageHead
        title={activeListing ? `${activeListing.name} | ZONE Marketplace` : "ZONE Marketplace | IDZONE"}
        description={activeListing
          ? `${activeListing.offer} in ${activeListing.locality}, ${activeListing.city}. ${activeListing.description} Fictional demo business.`
          : "Discover products, services and suppliers by category and location on the ZONE Marketplace demo."}
        path={activeListing ? businessPath(activeListing) : "/"}
        hero={!showingDetail}
      />
      <Navbar
        onHistory={() => setHistoryOpen(true)}
        savedCount={savedIds.length}
        onSaved={showSaved}
        onNavigateHome={showingDetail ? navigateHome : undefined}
      />
      <main className="marketplace-main">
        {showingDetail ? (
          activeListing ? (
            <BusinessDetailPage
              key={activeListing.id}
              now={now}
              onHistory={() => setHistoryOpen(true)}
              historyProps={historyProps}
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
            <Hero {...searchProps} scene={scene} onScene={setScene} onCategory={category => chooseCategory(category, false)} />
            <div className="marketplace-directory">
              {!saved.available && (
                <p className="storage-notice" role="alert">
                  Browser storage is unavailable. Bookmarks work for this session but will not persist
                  after refresh.
                </p>
              )}
              <CategoryGrid city={city} category={filters.category} onCategory={chooseCategory} />
              <LocalPicks city={city} saved={savedIds} compared={compareIds}
                onOpen={openBusiness} onSave={toggleSaved}
                onCompare={id => setCompareIds(ids => toggleComparison(ids, id))}
                onBrowse={(location, expand) => {
                  setFiltersOpen(expand);
                  changeFilters({ ...initialFilters, city: location });
                  scrollResults();
                }}
              />
              <Directory
                now={now} visibleCount={visibleCount} setVisibleCount={setVisibleCount}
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
              <Shortcuts onCategory={chooseCategory} onBrowseCategories={() => scrollToElement("categories")} />
              <RequirementFinder
                now={now}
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
              <ZoneCoins />
            </div>
            <About />
          </>
        )}
      </main>
      {historyProps && !activeListing && <EnquiryHistory {...historyProps} />}
      <Footer year={now.getFullYear()} onNavigate={showingDetail ? navigateHome : undefined} />
    </div>
  );
}
