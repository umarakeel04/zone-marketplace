(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/App.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sectors.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Hero$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Hero.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StorySection$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/StorySection.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ZoneCoins$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ZoneCoins.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RequirementFinder$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/RequirementFinder.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FeaturedBusinesses$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/FeaturedBusinesses.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$BusinessDetailPage$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/BusinessDetailPage.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/stories.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Directory$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Directory.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/storage.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function readSaved() {
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["readSavedIds"])(window.localStorage, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listings"].map((l)=>l.id));
    } catch  {
        return {
            ids: [],
            available: false
        };
    }
}
function readRecents() {
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["readRecentSearches"])(window.localStorage);
    } catch  {
        return [];
    }
}
function readBusinessIdFromUrl() {
    try {
        return new URLSearchParams(window.location.search).get("business");
    } catch  {
        return null;
    }
}
function writeBusinessUrl(id, enquiry = false, hash) {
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
        window.history.pushState({
            businessId: id
        }, "", url.toString());
    } catch  {
    /* ignore restricted history API */ }
}
function App() {
    _s();
    const [scene, setScene] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const palette = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"][scene];
    const [branchIds, setBranchIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [compareIds, setCompareIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"]);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [city, setCity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(readSaved);
    const [recentSearches, setRecentSearches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(readRecents);
    const savedIds = saved.ids;
    const [activeBusinessId, setActiveBusinessId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(readBusinessIdFromUrl);
    const [detailEnquiry, setDetailEnquiry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "App.useState": ()=>{
            try {
                return new URLSearchParams(window.location.search).get("section") === "enquiry";
            } catch  {
                return false;
            }
        }
    }["App.useState"]);
    const [activeRequirement, setActiveRequirement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [requirementState, setRequirementState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RequirementFinder$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["initialRequirementState"]);
    const [detailRequirement, setDetailRequirement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    const activeListing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getListingById"])(activeBusinessId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            let available = false;
            try {
                available = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["writeSavedIds"])(window.localStorage, savedIds);
            } catch  {
            /* browser blocked access */ }
            setSaved({
                "App.useEffect": (current)=>current.available === available ? current : {
                        ...current,
                        available
                    }
            }["App.useEffect"]);
        }
    }["App.useEffect"], [
        savedIds
    ]);
    // The marketplace mounts client-side, after the browser's initial anchor lookup.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            const hash = window.location.hash;
            if (!hash || readBusinessIdFromUrl()) return;
            const frame = requestAnimationFrame({
                "App.useEffect.frame": ()=>{
                    if (window.location.hash === hash && window.scrollY === 0) {
                        document.getElementById(hash.slice(1))?.scrollIntoView({
                            block: "start",
                            behavior: "instant"
                        });
                    }
                }
            }["App.useEffect.frame"]);
            return ({
                "App.useEffect": ()=>cancelAnimationFrame(frame)
            })["App.useEffect"];
        }
    }["App.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            function onPopState() {
                const nextId = readBusinessIdFromUrl();
                setActiveBusinessId(nextId);
                try {
                    setDetailEnquiry(new URLSearchParams(window.location.search).get("section") === "enquiry");
                } catch  {
                    setDetailEnquiry(false);
                }
            }
            window.addEventListener("popstate", onPopState);
            return ({
                "App.useEffect": ()=>window.removeEventListener("popstate", onPopState)
            })["App.useEffect"];
        }
    }["App.useEffect"], []);
    const rememberSearch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[rememberSearch]": (raw)=>{
            const clean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(raw);
            if (!clean) return;
            try {
                setRecentSearches((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["recordRecentSearch"])(window.localStorage, clean));
            } catch  {
                setRecentSearches({
                    "App.useCallback[rememberSearch]": (prev)=>[
                            clean,
                            ...prev.filter({
                                "App.useCallback[rememberSearch]": (i)=>i.toLowerCase() !== clean.toLowerCase()
                            }["App.useCallback[rememberSearch]"])
                        ].slice(0, 6)
                }["App.useCallback[rememberSearch]"]);
            }
        }
    }["App.useCallback[rememberSearch]"], []);
    function clearRecents() {
        try {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["clearRecentSearches"])(window.localStorage);
        } catch  {
        /* ignore */ }
        setRecentSearches([]);
    }
    function scrollToElement(id) {
        window.requestAnimationFrame(()=>{
            document.getElementById(id)?.scrollIntoView({
                block: "start",
                behavior: "auto"
            });
        });
    }
    function scrollResults() {
        scrollToElement("listings");
    }
    function changeFilters(next) {
        const clean = {
            ...next,
            query: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(next.query),
            locality: next.city ? next.locality : ""
        };
        if (clean.sort !== filters.sort) setBranchIds({});
        setFilters(clean);
        setQuery(clean.query);
        setCity(clean.city);
        setActiveRequirement((current)=>current && current.product === clean.query && current.city === clean.city && current.category === clean.category ? current : null);
    }
    function search(overrideQuery) {
        const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(overrideQuery ?? query);
        if (target) rememberSearch(target);
        changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            query: target,
            city
        });
        scrollResults();
    }
    function applySuggestion(payload) {
        const clean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(payload.query);
        if (clean) rememberSearch(clean);
        changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            query: clean,
            city,
            category: payload.category ?? "",
            type: payload.type ?? ""
        });
        scrollResults();
    }
    function chooseCategory(category) {
        setActiveBusinessId(null);
        writeBusinessUrl(null);
        changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            category,
            city
        });
        scrollResults();
    }
    function navigateHome(hash) {
        const targetId = hash?.replace(/^#/, "") || "";
        if (activeBusinessId) {
            setActiveBusinessId(null);
            setDetailEnquiry(false);
            writeBusinessUrl(null, false, hash);
            if (targetId) scrollToElement(targetId);
            else window.scrollTo({
                top: 0,
                behavior: "auto"
            });
            return;
        }
        if (targetId) scrollToElement(targetId);
    }
    function showSaved() {
        setActiveBusinessId(null);
        setDetailEnquiry(false);
        writeBusinessUrl(null);
        changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            savedOnly: true
        });
        window.setTimeout(scrollResults, 40);
    }
    function toggleSaved(id) {
        setSaved((current)=>({
                ...current,
                ids: current.ids.includes(id) ? current.ids.filter((v)=>v !== id) : [
                    ...current.ids,
                    id
                ]
            }));
    }
    function openBusiness(listing, enquiry = false, requirement) {
        const id = typeof listing === "string" ? listing : listing.id;
        setDetailEnquiry(enquiry);
        setDetailRequirement(requirement ?? (enquiry ? activeRequirement ?? undefined : undefined));
        setActiveBusinessId(id);
        writeBusinessUrl(id, enquiry);
    }
    function backToDirectory() {
        setActiveBusinessId(null);
        setDetailEnquiry(false);
        setDetailRequirement(undefined);
        writeBusinessUrl(null);
        window.setTimeout(()=>scrollToElement("listings"), 40);
    }
    function handleSeeAllFeatured(tab) {
        if (tab === "top_rated") changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            city,
            sort: "rating"
        });
        else if (tab === "suppliers") changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            city,
            type: "Wholesaler",
            sort: "reviews"
        });
        else if (tab === "nearby") changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            city,
            maxDistance: "10",
            sort: "recommended"
        });
        else changeFilters({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
            city,
            sort: "recommended"
        });
        scrollResults();
    }
    const showingDetail = Boolean(activeBusinessId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "market",
        "data-palette": palette.word,
        style: {
            "--base": palette.colour,
            "--light": palette.light
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                savedCount: savedIds.length,
                onSaved: showSaved,
                onNavigateHome: showingDetail ? navigateHome : undefined
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "marketplace-main",
                children: showingDetail ? activeListing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$BusinessDetailPage$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                    listing: activeListing,
                    saved: savedIds.includes(activeListing.id),
                    initialFocusEnquiry: detailEnquiry,
                    initialRequirement: detailRequirement,
                    onBack: backToDirectory,
                    onSave: ()=>toggleSaved(activeListing.id),
                    onSelectCategory: chooseCategory,
                    onOpenRelated: (related)=>openBusiness(related, false)
                }, activeListing.id, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 296,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "detail-not-found",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            children: "Business not found"
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 309,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "We could not find a demo listing matching “",
                                activeBusinessId,
                                "”. It may have been removed or the URL may be incomplete."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 310,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "primary-button",
                            onClick: backToDirectory,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    size: 16,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 315,
                                    columnNumber: 17
                                }, this),
                                " Return to marketplace"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 314,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 308,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Hero$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            scene: scene,
                            onScene: setScene,
                            query: query,
                            setQuery: setQuery,
                            city: city,
                            setCity: (next)=>{
                                setCity(next);
                                setFilters({
                                    ...filters,
                                    city: next,
                                    locality: ""
                                });
                                setActiveRequirement(null);
                            },
                            recentSearches: recentSearches,
                            onClearRecent: clearRecents,
                            onSearch: search,
                            onApplySuggestion: applySuggestion,
                            onOpenBusiness: (listingId)=>openBusiness(listingId, false),
                            onCategory: chooseCategory,
                            onBrowseCategories: ()=>scrollToElement("categories")
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 321,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "marketplace-directory",
                            children: [
                                !saved.available && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "storage-notice",
                                    role: "alert",
                                    children: "Browser storage is unavailable. Bookmarks work for this session but will not persist after refresh."
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 342,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Directory$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CategoryGrid"], {
                                    city: city,
                                    category: filters.category,
                                    onCategory: chooseCategory
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 347,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FeaturedBusinesses$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    city: city,
                                    savedIds: savedIds,
                                    onSave: toggleSaved,
                                    onOpenBusiness: (listing)=>openBusiness(listing, false),
                                    onSeeAll: handleSeeAllFeatured
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 348,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RequirementFinder$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    state: requirementState,
                                    setState: setRequirementState,
                                    onEnquire: (listing, requirement)=>openBusiness(listing, true, requirement),
                                    onOpenBusiness: (listing)=>openBusiness(listing, false),
                                    onViewAll: (requirement)=>{
                                        changeFilters({
                                            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"],
                                            query: requirement.product,
                                            city: requirement.city,
                                            category: requirement.category,
                                            sort: "rating"
                                        });
                                        setActiveRequirement(requirement);
                                        scrollResults();
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 355,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Directory$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Directory"], {
                                    branchIds: branchIds,
                                    onBranch: (name, id)=>setBranchIds((current)=>({
                                                ...current,
                                                [name]: id
                                            })),
                                    compareIds: compareIds,
                                    setCompareIds: setCompareIds,
                                    filters: filters,
                                    setFilters: changeFilters,
                                    savedIds: savedIds,
                                    onSave: toggleSaved,
                                    onOpen: (listing, enquiry)=>openBusiness(listing, enquiry),
                                    onReset: ()=>changeFilters(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["initialFilters"]),
                                    onSearchSubmit: rememberSearch
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 372,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 340,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            id: "about-marketplace",
                            className: "marketplace-vision",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "vision-note",
                                    children: "Vendor verification, messaging, analytics and rewards are proposed features. This demo uses fictional listings."
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 387,
                                    columnNumber: 15
                                }, this),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$stories$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["stories"].map((story)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StorySection$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                        story: story,
                                        palette: palette
                                    }, story.index, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 392,
                                        columnNumber: 17
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ZoneCoins$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 394,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 386,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 320,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                onNavigate: showingDetail ? navigateHome : undefined
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 399,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 283,
        columnNumber: 5
    }, this);
}
_s(App, "Oa3qE6HRr5Qqo7G80n13YNORe+4=");
_c = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/scene0.png.mjs { IMAGE => \"[project]/src/assets/scene0.png (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene0$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/scene0.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene0$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 560,
    height: 560,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABA0lEQVR42oWOT2hBcQDHf+897z1hE5tsrWmXbdZWTGv/WqZ2cFBvrcXW2lNCHPwpUQ7PQXJRThwof6IQSSnucqAcpdyk3FwdpF5+5CA3n+P3+zl8ANhBd8f9/n3gmVEEoLs7wDCCPJE8qh1aqubRqoqHAtkNgQsOtoLy9svgd/anXttwaf3pzGl9c6JU6EybE8VxkvpnMrHYgE0nRjAVH8NAuL5U/H3mEYLDB0KJ6IwOWrqeYIK1MBVoZ0pQHw1BjY8eik+lcqC6f/uIR5Ltaio3qTd6s3Kjx6YL2YXbFWjJzuVPAEUwDpcUio+PLq6uL58172qD6fWFMvJ5Ium6AAH7WAEP9EY68OE54QAAAABJRU5ErkJggg=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/scene1.png.mjs { IMAGE => \"[project]/src/assets/scene1.png (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene1$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/scene1.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene1$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 560,
    height: 560,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA8UlEQVR42o2OO2vCYBiFv+9NQpLapBbboYOpdCmUFro5SGl/QtYiODiIt8lBcRBBFME4qEN00SB4GVwCOgg6OIo3gouTTv4DcXD61Ezi5DOc5Rw4D0IXPIqON6tgd6BreE4Un5+kV5fTk//78Ra/Pl2/kv39wywxAnD/R1MdfbrR+4u93p8cegNjF4mlVYwB0DlC4Xy1Vt8Srbkm7Z5B1MGMeJNpDQNFmYNAMFdVlCUpqXPSmayIbAyJs1GYUzbry+kCgyz744lMeRSJK11/Mtv6rmTHUtSngeXuwfRgGJZjWd5C0wwLQNEg3NswzwnoFo4ioUNrqXLYywAAAABJRU5ErkJggg=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/scene2.png.mjs { IMAGE => \"[project]/src/assets/scene2.png (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene2$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/scene2.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene2$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 560,
    height: 560,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAz0lEQVR42o3KPQsBYQDA8ed40Ml563TylteObPJSSteN3srZJCGlOEW66WJh8gEMVp9AJjqLQTEYTCb5CNYny1l0dSb/9f8D4BuGAcxlhe4IpaehFoPgtwCpo3nWMu0xZiHkgFHVJIy+cCXT33CZ4amRqx2yNLfEDZRfAW6SKXSKFzTp3uUBd5bLWQmRlmRBBUb1G9quH/JK3Msit0BeMl5SAGVLs1Vm9xy3ji9pxr+v8wRKBUxFBWg1BtyE+2g7EUvlE8Fmm3UKDgJ6wD99AH2iML8cRowCAAAAAElFTkSuQmCC"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/automobiles.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/automobiles.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/automobiles.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDZuL25jinCSBIldkESLhccY4/Cpkn0Y1Y//9k="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/business-services.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/business-services.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/business-services.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDsreMtGpLHJHIHC/gB9KyjrqXLTQ//2Q=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/construction.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/construction.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/construction.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDvruGeS9Km6kCMMgLxjGKwqQ5mlexpFpK9j//Z"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/groceries.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/groceries.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/groceries.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDQkikuo4dS89l86UK0RGRj61yqPN71zplJLS2x/9k="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/healthcare.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/healthcare.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/healthcare.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDofthks97qWWMKqqT2PHX8a5k7m7jY/9k="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/thumbnails/salons.jpg.mjs { IMAGE => \"[project]/src/assets/thumbnails/salons.jpg (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/thumbnails/salons.jpg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 720,
    height: 405,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/wAARCAAFAAgDAREAAhEBAxEB/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDfudQutPgjeN1YMEJGMH8CD7VyqVjo5Uz/2Q=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/apple-leaf.webp.mjs { IMAGE => \"[project]/src/assets/window/apple-leaf.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/apple-leaf.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 425,
    height: 425,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRlYBAABXRUJQVlA4TEkBAAAvB8ABEM1VICICHghADgIAAIC7FcEgwicEBQgCQNIAAAAAAAAAAAAAAAGEAAIACQgAAEQEgE0QmQYBAOCBoOUgAAAAnP87Y6EYSYYEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoI1SQvwt54GA4CAAAACc/7UqggkBAAYBQMIAACAYAAAAAAAAAAAAAAAAwEAhIEABgYBJliT2HggIDgIAAMD53wIBgxAMQABAAAAAwASAgIEBBGIGCCEwAgABAEAAEAAAAIAxgdGXAAXgT0AhRJ4gAgEAQSHkLZj+XtxwTbF5t0n/ryZAF0ShN4dP9bnv8pxLW9fTlHkTXV3K13bfMVaKg26xyXRT6pGi/yXx9HmU7JO516W3bmxDPJTHMZt5ycNqo87OqnoGXbbUPdM2hnF3fl7tdcXmvckB8AHhsQIb6v81BQBvGQA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/apple-thumb.webp.mjs { IMAGE => \"[project]/src/assets/window/apple-thumb.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/apple-thumb.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 120,
    height: 120,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoABAABXRUJQVlA4THQBAAAvB8ABEM1VICICHgiADQIAAAD7DHqo/BXgAYJCUAEAAAAAAAAAAAAAAAAIACAAAqCgoHiEExJQFHkAAAA8EAAcRAAAgPPPuhmMjgogBJiAAIYOAAAAAAAIAAAEAAAAAABAeMATAEASDFQSaqUlywMBykEFAAA4//fudkXUxwcBCAAQBAAgIAAAAAAAAAAAAAAAAAAAACAAAgAClNmybfNAQGAQAQAAzv8GYSWhgAAAgQiBAAgAEQAAEIJAPA8iIQCAKAAABAgEgiEEAiJAmChZAAEMkAcyrEZ2XXG6nNUF09HFW01AElS7Li2ttC+VehqIkPjPG5Tv7UeCVkHDP6/68dXuN9Rr2DbHa2ifpnTZwlyjnSR/pDPPbBZr8hNGjnIu/pnjOwdRPI1ZNirSM889Br4NAMDlnFLMZQ+mdllLYBesVcjJ5x2iiPFeTFHxPw3CQRM38DPck+dvUj+68mx30/qXW9mGDvuwsiHO2H3FsdaFCwA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/apple.webp.mjs { IMAGE => \"[project]/src/assets/window/apple.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/apple.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 780,
    height: 780,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRn4BAABXRUJQVlA4THIBAAAvB8ABEM1VICICHgiADQIAAIC9thdEipCAFADgAQAABAAAAAAAAAAAAIAAgAAAHAQgIARF9Eqi/noAAAA8EAAbBAAAgPP/rx+9CgeQAIwABBAuAQAAAAAQAAAEAAAAACAAoAQAQJQAqEp0Sn6vPBCAIwQAAIDzv99W4iWCBAAARAAAEIAAAAAAAAAAAAAAAAAAAAAgAAABIKGyaX3zQEBgEAEAAM7/BmEloYAAAIEIgQAIABIAAAiCQDyBSAgAIAYAAAECgWAIDwIiQJgoAUMwBNgPkIRVPnsq9q1RtP9LMbeIQeAmN0skL9K7FnD0ceBZqs8osVdILDmVzF1dNCqX/OvLKW6r9ZXZohZv2MNIkjPn0vhir/EoBtGJiWd5QFtowh7nCMbQZQNKhx+uyXiPABn76EDe23/4My57EUwR9ibI8Oed0MbEva9FU/vOkQ5DtML9arhKpxp90hbP98LMzTc4tY7Q2waDLk9n1baU9UcA"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/bag.webp.mjs { IMAGE => \"[project]/src/assets/window/bag.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/bag.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1254,
    height: 1254,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRnIBAABXRUJQVlA4TGUBAAAvB8ABEM1VICICHghADgIAAIBrzXwgUH0BAKBEAAGAAAAAAAAAAAAAAAAAABAAAAAAaoLxCjL6ARYAAIAHApCDAAAAcP63bc1EglIPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCGKCovt93sPBMQIAQAA4PzvW58yKAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAmrN+3eSDAMAgAAADnvxcpSXUojhACEkWgBAEEgIIDBARQABAAAQEABACBAAIEQAgAJCARVAIQADgpo/sjh+WWsS9c3f9zowAogFDXmb1RDg7hTO0tV3nqvocHQNoS0cAeV63EV+UkjeRz2xPnvpEUHe/Rz58322Xzcn6DYpH3cLXHsK9NnmlZ/tBsJtnFzCTY9lkC09EBfn5HZbi0O92Q40TiQubGqKULAHWphsglnvcxfGobsinFaVoAOEm5Jy08Kb/2owtrH+O0TuplBwAA"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/chutney.webp.mjs { IMAGE => \"[project]/src/assets/window/chutney.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/chutney.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 627,
    height: 627,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRm4BAABXRUJQVlA4TGIBAAAvB8ABEM1VICICHghADCIAAICjJmmwJAiJITAAKEAAoSABAAAAAAAAAAAErwiAMRAAJABEjFAo1BcEAAAADwTtBAIAAOD833ZVAQA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAg+7XNg8ELQcBAADg/N9NtxUlUwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAILJG0UZ9DwQgBwEAAOD8bwlsCQEpAQIEBgAABQAABClABJCAAgIEAACQFEAQAEABogCoQCiJTwADwATFN5mu/c5HuHXa+sALgOMS6WhJtWpfz9qVvQx56zkDzQA1eXpczFKJfnnkOwx+TjtrT8RdkiFLWAuDhM96segGegD1T7dcLm3w0CUIIBqO+F0ZWwM08VvLri1tn3Jsr7Lf9gQvFjoj0xjTuAfTmzztSeXv5rrf+9zsbek0N0qe/rEDgLs4pWIh/xQM132lkB3FBgA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/earbud.webp.mjs { IMAGE => \"[project]/src/assets/window/earbud.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/earbud.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 627,
    height: 627,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRjgBAABXRUJQVlA4TCwBAAAvB8ABEM1VICICHggwDAIAAID1I5AggCcAQcABAATwKAgAAAAAAAAAAgAAABIRCEQoOQRIIgQO3q8HAAA8EHICAAAAgPO/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADNAyE4QAAAADj/+zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACg1nsgADkIAAAA538zACUAKAKAAAEBAEACQMAAAgggGACYQEIFYAADZgADABACgJHQIF8CBuCBSFJOc0GLOs0LkJSisGNlFiFHzZ6fnsJ8eHk7pD1TfG2n/oQkY68m8FdITjg1zp8nM/TI1bNpPqP/8K8aXWdZA42tyh0L8Cnue/G8qVb1m2oLAbhQStPlHbOaAPAfvrPZCbkaAAc="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/gift-thumb.webp.mjs { IMAGE => \"[project]/src/assets/window/gift-thumb.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/gift-thumb.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 120,
    height: 120,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRn4BAABXRUJQVlA4THIBAAAvB8ABEM1VICICHgiADQIAAABLVeUkAYJAAgAAEAQEAAAAAAAAAAAAAAAAkiAkAhDoRUIKRF8idfMAAAA8EAAbBAAAgPN/Ul2t+EE8FS6NAAgAAACAAAAAAAAAAAAABBAAAAAQACgSkBDEaWryQAByEAAAAM5/78cvlhpmJAiGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCCKsoac3NA8GAQQAAADj/hRAhAAEiAAAAREEQAIigBEEEgIBEAAAEgSSQAAQQAADgIHQIUqUy/F8lS38rza68+IbRfHnLoxxV1PcNjysD0fz6jFeTw8imNrbbMBU5Y10tE+ycYJhqt/SJR6LbvjatgG2QTtVi421KuW/y+c51GIP28CbS48ouLSPI9xEEubrXJnCCAUOmxZmyXZCCfvGoa6nC3fURAI3yCKEtR+4AVqdykP/+CHKQt8DzCEDcUNxePKiTS1lg2gt9TME8U4obGmO9ZzjLxG+pLsUH"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/gift.webp.mjs { IMAGE => \"[project]/src/assets/window/gift.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/gift.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 780,
    height: 780,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoIBAABXRUJQVlA4THUBAAAvB8ABEM1VICICHgiADQIAAID7kVxFQDgABSAAAYAAAQQAAAAAAAAAAABAQIggAiDgCbwTEhWl9PcdAADAAwGwQQAAADj/FflfVHcUp4pLSQAEAAAQAAAAAAAAAAAAEAAAEABAAKAgoQIIzlHr8kAAchAAAADOv2tWz7IsYyAESgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJKieRMbWzwPBgEEAAAA4/4UQIQABIgAAAESCEACIoARBBECARAAABIEkkAAEEAAA4CByCFKlEkOlMBatMua8efrxQ7UVjKPK2H5GszoEWpo9MZVnmKm9zdU2kPzKki6VbkEOG3wdlzYJXtJ9osyQKhsTp0aR9ogoLhXJ9242OB/g1cLQrCzUMPrNp7SIV+e9lYE9IE6vpmtH6npCAX5wcYnU330/Y8MWcMDBO7bEgSxOMCLN8QltRN7//zwgmE8AW155obvOvPzTXcB4BNOMdF1Lg5Z3tnucxKYrjTgAAA=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/leaf-left.webp.mjs { IMAGE => \"[project]/src/assets/window/leaf-left.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/leaf-left.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 218,
    height: 240,
    blurWidth: 7,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRiIBAABXRUJQVlA4TBYBAAAvBsABEM1VICICHggICgMAAIDb20CYPQC0BDAADAAEAAAAAAAAAAAAAAAAAGCIABgAAACANBAoFBgAgAeCYQIAAABw/uuVdCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPSFAveSBoKQwAAADn/4Y1NlgOEIAABgAAAAAAAAAAAAAAAAAAAAAAAAOAIQBgSAAuSPI9EIATCAAAgPO/TRAAEA+QAAAgAAgACEAAgAB4AAIFwAAAAABABCAAAAABAQSoBAjAvyBa/1KCGMBUd3OPLwd7m73VAhj76d9lRdxqxYfLFbEFQBCf80+Hj2Dz/XJNo0o4ALY3tW73Ju3z1fg/atLZLoAFcStnj/2JqeX6xWMDAA=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/leaf-right.webp.mjs { IMAGE => \"[project]/src/assets/window/leaf-right.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/leaf-right.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 214,
    height: 240,
    blurWidth: 7,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRjQBAABXRUJQVlA4TCgBAAAvBsABEM1VICICHggIDgIAAICLITYNoc0QAAAAw4wBDwAAAAAAAAAAAAAAAAAAAAAAAA9AEJFBmiAAAB4ICAoDAADA+R9UUwCBAQAAAGIhACAAAAAAAAAAAAAAAAAAAAAAAAACCsEk6/ceCAgOAgAAwPlfE8AgMIoAAAAAAAAAAAAAAAAAAAAAAAAAAHgDIQIABsDkRe0z9jwQDBAGAACA818OiIILSAAoAABwAAAAAAAERwjAwTk4AACAEHcAAAAAAfAEgAPwJyAA/q3+cpFvdse0UZ8AvnDUlnGcteUr92tL3+smAEBNaur3YqSH/a1rm2V3f1cAL9OvYb3PsNSu/rHuZd2PB4hW8Vd7j3tLd4z5MuOZxQyAZEEeIZdzbFWPkUJ83NwBAA=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/loom-thumb.webp.mjs { IMAGE => \"[project]/src/assets/window/loom-thumb.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/loom-thumb.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 120,
    height: 120,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoABAABXRUJQVlA4THQBAAAvB8ABEM1VICICHgiADQIAAIC/xdW1SDk1hEQBAAABAAAAAAAAAAAAAAAAAAAAAAAAoOQgVXRyfhMAAAAPBMAGAQAA4Py3pf91URX1CAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZovrr9DQPBACFEQAA4PzvuvW2RWcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+Am1WZVXfngQDYIAAAAJz/coheAaCEEw4AAAAIAASBAAKACkEpICQchyOIKBQASAAgggAEBJDgnhJAUwDQxOHhM91E3K58LzBbuqtzSXH4k2/JzCI6vmcMpXMGjV1+hENt2qNV/L7tVW7wjMcQh5Sf/RVEEzeh/ZU/ILgdld9wNCpOE5oZGmYbRbSpP6qdB6L7jYHANmPgzvpdJlIurc6jLuiqRU9MpgIFCIDIX0Dzs6RC1Fq6fzjMQovmkypfIMTUL/BYPHdP9G+KF+MgG9eH01IP43y9J47WlusPwgc="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/loom.webp.mjs { IMAGE => \"[project]/src/assets/window/loom.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/loom.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1254,
    height: 1254,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoABAABXRUJQVlA4THMBAAAvB8ABEM1VICICHgiADQIAAIDdq3qm4HFcIYBHAAEAAAAAAAAAAAAAAAAAAAAAAAAA0KMQ7udEV/0CAADwQAByEAAAAM7/trZNalQqWQIABQAAAAAAAAAAAAAAAAAAAAAAAAAAAACoEGpPVbU0DwQghQEAAOD8777R1GwbAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgKFsl1P7ngQDYIAAAAJz/MoirAFDCCQcAAAAEAIKAAAFAhaAUEBLC4QhCDgUAEgCIIAABASS4JwAGAMBe9fGe3g84A5UShZo6O6rKayCuns5LEmpKsndvH5QQ9zjaUW2lazU/e+fiBU4bJtPEYq2u0Cd+Sxov+YHZbsj9cGsooR+sMhi5jBcmjYM1K7+Fu8NB2s4jkWMb1ZoXlKaMjHPUcrEIZ+M//TLCw4mw/WykkuXB7KW8o8kmhsVUhVIgwfTH+BwIe2Tyb3yTvmYuhoeLvh605aq7M97zvUngBwA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/ribbon.webp.mjs { IMAGE => \"[project]/src/assets/window/ribbon.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/ribbon.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 756,
    height: 756,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRjgBAABXRUJQVlA4TCsBAAAvB8ABEM1VICICHgiADQIAAIBZCQjID4BCAQgEOAAAAI4DwAEAAAAAAAEEcADu4MDvAAAcAiCA+HeQAAA8ELQcBAAAgPN/X0dtZuKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACChGBtLch4ICAoDAADA+d/PaAbFk8ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPBREs0XkgQCkMAAAAJz/fQCoABgECDAQADEQAAAAAGAAAPQEAACAAmCMAQABIIBgAAAgEJ8ABIBfZKMXxJZlR1sGBQ3aqhNq2T53lB63NE7txvIoWdR2Kbd7zcNPNjVf/2Pfa3Lv/YUntjm9IX9u3vP64wjD3KleZy6+6Zu67+f1sG36PP+5agACeePYBZEGKCFCCADwBQA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/sound-1280-thumb.webp.mjs { IMAGE => \"[project]/src/assets/window/sound-1280-thumb.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/sound-1280-thumb.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 120,
    height: 120,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRj4BAABXRUJQVlA4TDIBAAAvB8ABEM1VICICHgiADQIAAIDVlCPS6Z0CkBQECoAAAAAAAAAAAAAAAAAAAAAAAIEIxaNESgB/Ve4BAADwQMgJAAAAAM7/FgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB6D4ScAAAAAOD8bwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACg90CAYRAAAADOfxX+RBRARKqQAAA4AQAAgACOCADSiQACAACADhwAAYCEQBJAQkLAiQQMBBVZiNAWR3a0agedAHw8i37iE+Jjr0m4GwsBg0n8k25lsUfyK8WNekKtgtrGIQ1NPmWhy5EOjKIlz1YxVMqQpJ5bSLBLosuYxn3JFWTHlF2QOafnPrSbHjcQoHP/z2y+Z+HdEID8UIoVNVHGeDQ="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/speaker.webp.mjs { IMAGE => \"[project]/src/assets/window/speaker.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/speaker.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 627,
    height: 627,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRmQBAABXRUJQVlA4TFcBAAAvB8ABEM1VICICHghADgIAAIArUoCABCIACBCAEAwIIAAAAAAAAAAAAAAAwAACAAVBDzRYM6XXiNUAAAAeCLgRAwAAwPlf2oUHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADMb2k9EBAcBAAAgPO/adk0ShgCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIITPQHzatvdAQGAQAQAAzv+qQCCAAIBIAYAABYBQAAAKAgAq8EASQQCAAgAEJCAAgABAEq9AbCyLSV53z+zytch+9w9TPygAgfWfTLnr+EKMH0RimuFMAOFR/dN5XmdN2lnz4R5d/6c4AQ1AjDPKncI0m6W/HTvBETf/moluhMNjctt53pMus4aR8W7wxzfXVRYbgCrdVH89F5+mc2joKKK8RgDA08XaMtrW6ewmyUXIc68kPQAEp/rMj1TK0i4uzUQrbzgBAA=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/spool.webp.mjs { IMAGE => \"[project]/src/assets/window/spool.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/spool.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 627,
    height: 627,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRngBAABXRUJQVlA4TGsBAAAvB8ABEM1VICICHghADgIAAIDbHrBlCIoCkAAgIAAQAAAAAAAAAAAAAAAAAAgAoBAAFiELlClK1PoAAAAeCEAOAgAAwPmfnyYJIn6gRgEAAAAQAAAAAAAAAAAAAAAAAAgAAAACyBCRshZSNdR7IAA5CAAAAOd/W7/1ywqiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAq9iQXXsPBCAHAQAA4PzvtwAKRUgogQAIQgBAAAoCAAgAQgAIIEJAGAAIAAAABEwZgABCBtgnAAIAnTBp6mfz/2SGbd3XS24WMAD8dI/wda2KVR1rU1Se9UbACAAI5hXz1Sf9G3dDlNPiC0WsBRwBgHp7Vq53N/Ms2cOdoz/GU9cPcEYzrb4y6cDccoah793LqB44CwBM5uv2L5duISoGhzycVyqatAmpjI4YdLufQ2+ORdp4BZueiCnSqgVZUyMI+I5inN9mG/bWPar8oda5/G1T+gEA"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/table-1280-thumb.webp.mjs { IMAGE => \"[project]/src/assets/window/table-1280-thumb.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/table-1280-thumb.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 120,
    height: 120,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoABAABXRUJQVlA4THQBAAAvB8ABEM1VICICHgiADQIAAIAdiB5Biby4FABUwAUgAAQEAQAAAAAAAAAAAIQAIQckpCCEqBNcEopDAADAAwGwQQAAADj/7UkPVaGOEJwiISIAAAAAAAAAAAAAAAAAAAAAAAAACPGcOEDKQ1fZPRCgHFQAAIDzP1a22hEGUloCAAABAAAAAAAAAAAAAAAAAAAAAACABOD4RkIkpfQN8/JAgGEQAAAAzn8vF3pJAAIBAgAUBwiAIARBEoEAgAOBgh8ACADIBQAAIAAEIAIIXPIEIAJA+DHCQQHo8yuDgKCxzyVJShwR80D8eSlDVw3THEUxIhx+3F0jnbeDTUEX47x7Ular3Oswf9O8vRvanCLja8a8hAYe7PyM1/suxjWVbiFV4n6BSQuOMEFaB3+pbaqZ2ikKuJ9nJ/VfL9vp8VjI42OGKKe/+9Rno0Yhr0Gv2Jg3dtAroO2zt8vstplCDtZetWr7WfeDMqzEXi5irdpx44kf+Q0="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/table-1280.webp.mjs { IMAGE => \"[project]/src/assets/window/table-1280.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/table-1280.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1280,
    height: 1280,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRoABAABXRUJQVlA4THMBAAAvB8ABEM1VICICHgiADQIAAIClukI5IPBOAAJQOQRFAAQgAAAAAAAAAAAAgIOAAAECKsUFFFFcAhMQAADwQABsEAAAAM5/y5MVEK9ATwIDSAIAAAAAAAAAAAAAAAAAAAAAAABAwqkqAChc5aXfAwGwQQAAADj/6adPc1SgrlwAQAAAAAAAAAAAAAAAAAAAAAAAAAAQASWVgpwgdc77PRCAHAQAAIDzv5UXqkQAgQABAIkAAiAIQRBFIABgIMCgAIAAgFIAAAACQAAigMAknwAgAAC/CcGwgkjomAYAGAimE/+hJ10SSJuVam9qHkY/dL4tgs2ap4/76yi6dW/acRU8KZ6bkpGNouqtRH3LKjnj3M8eBePcn7BGVAEpIU+zrcjexaX+wBF5aFMiHCpOVkk89Skx37M7/j+WeL5bqL8BChSfTT994imXXm5HtylUGqmAW0TuOHklZcsw43Rd4mp13fZad+cu52kitYx5vW40vA+7AQA="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/window/table-640.webp.mjs { IMAGE => \"[project]/src/assets/window/table-640.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/window/table-640.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 640,
    height: 640,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRn4BAABXRUJQVlA4THIBAAAvB8ABEM1VICICHgiADQIAAIAproIOuOBCgAAqhyAOAggEAAAAAAAAAAAAICRAgAA5cNwjKJy4wJVAAADAAwGwQQAAADj/NSrVBTQBFkQKKAIAAAAAAAAAAAAAAAAAAAAAAABAoFcRAgiq56XPAwGwQQAAADj/ydTvf8gh/uMAAAIAAAAAAAAAAAAAAAAAAAAAAABAApQeBS8BXYXXPBCAHAQAAIDzv5UXqkQAgQABAIkAAiAIQRBFIABgIMCgAIAAgFIAAAACQAAigMAknwAgAAC/D2Qg/Mg51AAAzyMzinMY05skdGecQ9PV/UiCx0f+b9Py6vN+P5pu2ft2WFk1qZRi2aoYZZwqxqfkyRbXMnpYDuf6KkugC1Sh8iILRfXOLpYVZ5hhTw06tFyuNZGU0uBKz+Hwv61gaRz0b/EiE58tP/vwc1g6uR9+28DoJ9IIc+C5wXdUclknPpmbXZM27aJ9ZzY1y1kqNTa13sXgTHED"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/assets/zonecoin.webp.mjs { IMAGE => \"[project]/src/assets/zonecoin.webp (static in ecmascript, tag client)\" } [client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/assets/zonecoin.webp (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 960,
    height: 1441,
    blurWidth: 5,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRhYBAABXRUJQVlA4TAkBAAAvBMABEM1VICICHgiACQMAAICyqBYIAo4ACQAAAQAAAIADAAAAAAAAgAMAAAAQAAkhCDgHOMA2AAAAHshGDgAAAMD55+YBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAph4Itg0AAADA+af9AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALp4IAApDAAAAOd/TAAbBDxgDwAAABAMAAIIAACAAQQAAAABAAAmAIIBCGIMAAbhkWqpoTxZlkVSSD4g2RlCu9BF3J0iE2JLQlF2A1aUa9T7DXUDjwHQba55h3L+HAXpdvAs6D+d4nWjDdxPfVbNrOmr/u0dxzd/tYwCAA=="
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/BusinessDetailPage.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>BusinessDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.mjs [client] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.mjs [client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.mjs [client] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/store.mjs [client] (ecmascript) <export default as Store>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.mjs [client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/storage.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingMedia.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
function BusinessDetailPage({ listing, saved, initialFocusEnquiry = false, initialRequirement, onBack, onSave, onSelectCategory, onOpenRelated }) {
    _s();
    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const verified = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isVerifiedListing"])(listing);
    const slides = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BusinessDetailPage.useMemo[slides]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["getListingGallerySlides"])(listing)
    }["BusinessDetailPage.useMemo[slides]"], [
        listing
    ]);
    const related = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BusinessDetailPage.useMemo[related]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getRelatedListings"])(listing, 4)
    }["BusinessDetailPage.useMemo[related]"], [
        listing
    ]);
    const { value: priceMain, unit: priceUnit } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parsePriceParts"])(listing.price);
    const [slideIndex, setSlideIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [copyError, setCopyError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "BusinessDetailPage.useState": ()=>new Date()
    }["BusinessDetailPage.useState"]);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(initialRequirement?.product ?? "");
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(initialRequirement?.quantity ?? "");
    const [preferredDate, setPreferredDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [confirmation, setConfirmation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [storageError, setStorageError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [submissionId, setSubmissionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "BusinessDetailPage.useState": ()=>`DEMO-${globalThis.crypto?.randomUUID?.().toUpperCase() ?? Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 10).toUpperCase()}`
    }["BusinessDetailPage.useState"]);
    const submittedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const enquirySectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const messageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessDetailPage.useEffect": ()=>{
            const interval = window.setInterval({
                "BusinessDetailPage.useEffect.interval": ()=>setNow(new Date())
            }["BusinessDetailPage.useEffect.interval"], 15000);
            return ({
                "BusinessDetailPage.useEffect": ()=>window.clearInterval(interval)
            })["BusinessDetailPage.useEffect"];
        }
    }["BusinessDetailPage.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessDetailPage.useEffect": ()=>{
            if (initialFocusEnquiry && enquirySectionRef.current) {
                enquirySectionRef.current.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                    block: "start"
                });
                window.setTimeout({
                    "BusinessDetailPage.useEffect": ()=>messageRef.current?.focus({
                            preventScroll: true
                        })
                }["BusinessDetailPage.useEffect"], 120);
            } else {
                window.scrollTo({
                    top: 0,
                    behavior: "auto"
                });
            }
        }
    }["BusinessDetailPage.useEffect"], [
        listing.id,
        initialFocusEnquiry
    ]);
    const openNow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isOpenNow"])(listing, now);
    function jumpToEnquiry(prefill) {
        if (prefill) {
            setMessage(prefill);
            setConfirmation("");
            submittedRef.current = false;
            setSubmissionId(`DEMO-${globalThis.crypto?.randomUUID?.().toUpperCase() ?? Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 10).toUpperCase()}`);
        }
        enquirySectionRef.current?.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start"
        });
        window.setTimeout(()=>messageRef.current?.focus({
                preventScroll: true
            }), 150);
    }
    async function handleShare() {
        setCopyError(false);
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(()=>setCopied(false), 2200);
        } catch  {
            setCopyError(true);
            window.setTimeout(()=>setCopyError(false), 2800);
        }
    }
    function handleSubmitEnquiry(event) {
        event.preventDefault();
        if (submittedRef.current) return;
        const finalQuantity = preferredDate ? `${quantity.trim()}${quantity.trim() ? " · " : ""}Target ${preferredDate}`.slice(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUANTITY_LENGTH"]) : quantity;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["validateEnquiry"])(message, finalQuantity)) {
            setStorageError("invalid");
            return;
        }
        submittedRef.current = true;
        setStorageError(null);
        try {
            const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["saveDemoEnquiry"])(window.localStorage, listing.id, message, finalQuantity, submissionId, new Date().toISOString());
            if (result.ok) setConfirmation(result.record.id);
            else {
                setStorageError(result.error);
                submittedRef.current = false;
            }
        } catch  {
            setStorageError("unavailable");
            submittedRef.current = false;
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "detail-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "demo-notice",
                role: "note",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                size: 20,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 172,
                                columnNumber: 17
                            }, this),
                            " Fictional business"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Products, prices, hours and reviews are examples. Enquiries stay on this device."
                    }, void 0, false, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "detail-container",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "detail-topbar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "detail-back-btn",
                                onClick: onBack,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        size: 16,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    " Back to marketplace"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                className: "detail-breadcrumb",
                                "aria-label": "Breadcrumb",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: onBack,
                                        children: "Marketplace"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 182,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onSelectCategory(listing.category),
                                        children: listing.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 184,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-current": "page",
                                        children: displayName
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 186,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "detail-share-btn",
                                onClick: handleShare,
                                children: [
                                    copied ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 189,
                                        columnNumber: 23
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 189,
                                        columnNumber: 64
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: copied ? "Link copied" : copyError ? "Copy URL from bar" : "Share"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "detail-vendor-header",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "detail-vendor-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["VendorLogo"], {
                                        listing: listing,
                                        size: "xl"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "detail-vendor-info",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-title-row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                        children: displayName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 17
                                                    }, this),
                                                    verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["VerifiedBadge"], {}, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 30
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 199,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "detail-subtitle",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                        size: 14,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 204,
                                                        columnNumber: 17
                                                    }, this),
                                                    " ",
                                                    listing.locality,
                                                    ", ",
                                                    listing.city,
                                                    ", ",
                                                    listing.state,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "detail-dot-sep",
                                                        "aria-hidden": "true",
                                                        children: "·"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 205,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            "~",
                                                            listing.distanceKm,
                                                            " km from centre (sample)"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 206,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 203,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ListingMetaLabels"], {
                                                listing: listing
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 208,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 198,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "detail-vendor-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `save-button detail-save-btn ${saved ? "is-saved" : ""}`,
                                        onClick: onSave,
                                        "aria-pressed": saved,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                                                size: 17,
                                                fill: saved ? "currentColor" : "none",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 218,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: saved ? "Saved" : "Save"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "primary-button detail-enquire-top",
                                        onClick: ()=>jumpToEnquiry(),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                size: 16,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 222,
                                                columnNumber: 15
                                            }, this),
                                            " Request price"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 221,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "detail-hero-grid",
                        "aria-label": "Gallery and business specifications",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "detail-gallery",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "detail-thumb-rail",
                                        role: "tablist",
                                        "aria-label": "Gallery thumbnails",
                                        children: slides.map((slide, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                role: "tab",
                                                "aria-selected": slideIndex === idx,
                                                "aria-label": `View slide ${idx + 1}: ${slide.label}`,
                                                className: `detail-thumb-btn ${slideIndex === idx ? "is-active" : ""}`,
                                                onClick: ()=>setSlideIndex(idx),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["GallerySlideView"], {
                                                    slide: slide,
                                                    listing: listing,
                                                    compact: true
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 241,
                                                    columnNumber: 19
                                                }, this)
                                            }, slide.id, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 232,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 230,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
                                        className: "detail-stage",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["GallerySlideView"], {
                                                slide: slides[slideIndex],
                                                listing: listing
                                            }, slides[slideIndex].id, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 247,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "gallery-arrow gallery-arrow-prev",
                                                "aria-label": "Previous image",
                                                onClick: ()=>setSlideIndex((i)=>(i - 1 + slides.length) % slides.length),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 248,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "gallery-arrow gallery-arrow-next",
                                                "aria-label": "Next image",
                                                onClick: ()=>setSlideIndex((i)=>(i + 1) % slides.length),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 256,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "gallery-counter",
                                                "aria-live": "polite",
                                                children: [
                                                    slideIndex + 1,
                                                    " / ",
                                                    slides.length
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 264,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: "detail-spec-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "detail-spec-head",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "spec-eyebrow",
                                                children: "Business & pricing summary"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 272,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `opening-status ${openNow ? "is-open" : "is-closed"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        size: 12,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 274,
                                                        columnNumber: 17
                                                    }, this),
                                                    openNow ? "Open now" : "Closed now"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 273,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "detail-price-callout",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "spec-muted",
                                                children: "Indicative price"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 280,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-price-value",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: priceUnit ? `From ${priceMain}` : priceMain
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 17
                                                    }, this),
                                                    priceUnit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            "/ ",
                                                            priceUnit
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 31
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 281,
                                                columnNumber: 15
                                            }, this),
                                            listing.moq ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "moq-pill",
                                                children: [
                                                    "MOQ ",
                                                    listing.moq
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "moq-pill is-flex",
                                                children: "Flexible order quantity"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 288,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 279,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                        className: "detail-spec-list",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Listing ID"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 294,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: listing.id.toUpperCase()
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 293,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Business type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 298,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: listing.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 299,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 297,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Category"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 302,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: listing.category
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 303,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 301,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Availability"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 306,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `availability-pill is-${listing.availability}`,
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["availabilityLabels"][listing.availability]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 308,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 305,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Delivery"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: listing.deliveryAvailable ? "Available (sample)" : "In-person / pickup"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 315,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 313,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Typical response"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 318,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: listing.response
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 319,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 317,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Sample rating"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 322,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: "spec-rating",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                size: 13,
                                                                fill: "currentColor",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 324,
                                                                columnNumber: 19
                                                            }, this),
                                                            listing.rating.toFixed(1),
                                                            " (",
                                                            listing.reviews,
                                                            " demo reviews)"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 292,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "primary-button detail-spec-cta",
                                        onClick: ()=>jumpToEnquiry(),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                size: 17,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 331,
                                                columnNumber: 15
                                            }, this),
                                            " Request price / Enquire"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "spec-note",
                                        children: "Demo listing — no real verification badge is shown and no message leaves this device."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 333,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 270,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "detail-section-tabs",
                        "aria-label": "Business details sections",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#business-overview",
                                children: "Overview"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 339,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#business-products",
                                children: "Products"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 340,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#business-location",
                                children: "Location & Hours"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 341,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#business-reviews",
                                children: "Reviews"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 342,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#business-enquiry",
                                children: "Enquiry"
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 343,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 338,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "detail-content-grid",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "detail-main-column",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        id: "business-overview",
                                        className: "detail-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Business overview"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 350,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "detail-lead",
                                                children: listing.offer
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 351,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: listing.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 352,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-highlight-row",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__["Store"], {
                                                                size: 18,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 355,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: listing.type
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 356,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 354,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                                                size: 18,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 359,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 360,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 358,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                                                size: 18,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 363,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: listing.deliveryAvailable ? "Delivery offered" : "On-site / pickup"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 364,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 362,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 353,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 349,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        id: "business-products",
                                        className: "detail-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-card-head",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        children: "Products & services"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 372,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            listing.productDetails.length,
                                                            " demo items"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 373,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 371,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-products-grid",
                                                children: listing.productDetails.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "detail-product-item",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "detail-product-top",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: item.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 379,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    item.price && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "detail-product-price",
                                                                        children: item.price
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 380,
                                                                        columnNumber: 38
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 378,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: item.description
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 382,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "text-button",
                                                                onClick: ()=>jumpToEnquiry(`Interested in ${item.name} from ${displayName}.`),
                                                                children: [
                                                                    "Enquire about ",
                                                                    item.name,
                                                                    " →"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 383,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, item.name, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 377,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 375,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 370,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "detail-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Pricing & minimum order"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 397,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-pricing-grid",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "spec-muted",
                                                                children: "Indicative starting rate"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 400,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: listing.price
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 401,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "Illustrative pricing for prototype comparison only."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 402,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 399,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "spec-muted",
                                                                children: "Minimum order quantity"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 405,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: listing.moq ?? "No fixed minimum"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 406,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: [
                                                                    "Availability status: ",
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["availabilityLabels"][listing.availability],
                                                                    "."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 407,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 404,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 398,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 396,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        id: "business-location",
                                        className: "detail-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Location & operating hours"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 414,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-loc-grid",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Service area"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 417,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "detail-loc-line",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                        size: 15,
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 419,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: [
                                                                            listing.locality,
                                                                            ", ",
                                                                            listing.city,
                                                                            ", ",
                                                                            listing.state
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 420,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 418,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: listing.serviceArea
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 422,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "spec-muted",
                                                                children: [
                                                                    "Approx. ",
                                                                    listing.distanceKm,
                                                                    " km from city centre (illustrative)"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 423,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 416,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Availability (IST)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 426,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "detail-hours-row",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: `opening-status ${openNow ? "is-open" : "is-closed"}`,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                size: 12,
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                lineNumber: 429,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            openNow ? "Open now" : "Closed now"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 428,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatBusinessHours"])(listing.hours)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 432,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 427,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "Illustrative schedule interpreted in India Standard Time — not live business availability."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 434,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 425,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 415,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 413,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        id: "business-reviews",
                                        className: "detail-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-card-head",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        children: "Sample customer feedback"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 442,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "detail-review-score",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                size: 14,
                                                                fill: "currentColor",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 444,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: listing.rating.toFixed(1)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 445,
                                                                columnNumber: 19
                                                            }, this),
                                                            " · ",
                                                            listing.reviews,
                                                            " demo reviews"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 443,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 441,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "detail-review-note",
                                                children: "These feedback entries are fictional demo content generated to illustrate the review section layout."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 448,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "detail-reviews-list",
                                                children: listing.sampleReviews.map((review)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                                        className: "detail-review-item",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "detail-review-meta",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                children: review.author
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                lineNumber: 454,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: review.role
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                lineNumber: 455,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 453,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "detail-review-right",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "review-star-chip",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                        size: 11,
                                                                                        fill: "currentColor",
                                                                                        "aria-hidden": "true"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                        lineNumber: 459,
                                                                                        columnNumber: 27
                                                                                    }, this),
                                                                                    " ",
                                                                                    review.rating.toFixed(1)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                lineNumber: 458,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "spec-muted",
                                                                                children: review.date
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                                lineNumber: 461,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                        lineNumber: 457,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 452,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: review.comment
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 464,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, review.id, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 451,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 449,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 440,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 347,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: "detail-enquiry-column",
                                id: "business-enquiry",
                                ref: enquirySectionRef,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "detail-enquiry-card",
                                    role: "region",
                                    "aria-label": "Demo enquiry",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "detail-enquiry-header",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "enquiry-icon-badge",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                        size: 17,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 476,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 475,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            children: "Request price / Enquiry"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 479,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "For ",
                                                                displayName
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 480,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                            lineNumber: 474,
                                            columnNumber: 15
                                        }, this),
                                        confirmation ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "enquiry-success",
                                            role: "status",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                    size: 22
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 486,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: "Demo enquiry saved"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 488,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "Reference ",
                                                                confirmation,
                                                                ". Stored on this device only; no message has been sent to a business."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 489,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 487,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                            lineNumber: 485,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                            className: "enquiry-form detail-rfq-form",
                                            onSubmit: handleSubmitEnquiry,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "detail-rfq-note",
                                                    children: "Try the enquiry flow. Do not enter personal details — no real supplier is contacted."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 494,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Requirement"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 496,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                            ref: messageRef,
                                                            required: true,
                                                            rows: 4,
                                                            value: message,
                                                            maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_REQUIREMENT_LENGTH"],
                                                            onChange: (e)=>setMessage(e.target.value),
                                                            placeholder: "Describe the product, specifications or service you need"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 497,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "input-count",
                                                            children: [
                                                                message.length,
                                                                "/",
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_REQUIREMENT_LENGTH"]
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 506,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 495,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Order quantity (optional)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 509,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            value: quantity,
                                                            maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUANTITY_LENGTH"],
                                                            onChange: (e)=>setQuantity(e.target.value),
                                                            placeholder: listing.moq ? `e.g. ${listing.moq}` : "e.g. 10 units"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 510,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Expected date (optional)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 518,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "date",
                                                            value: preferredDate,
                                                            onChange: (e)=>setPreferredDate(e.target.value)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                            lineNumber: 519,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 517,
                                                    columnNumber: 19
                                                }, this),
                                                storageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    role: "alert",
                                                    children: storageError === "corrupt" ? "Existing demo enquiries are invalid. Your stored data was not overwritten. Clear this website’s enquiry storage before retrying." : storageError === "invalid" ? "Please enter a valid requirement within the character limits." : "Your browser could not save this demo enquiry. Please allow local storage and try again."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 526,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "primary-button",
                                                    type: "submit",
                                                    disabled: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["validateEnquiry"])(message, quantity),
                                                    children: "Save demo enquiry"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                    lineNumber: 534,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                            lineNumber: 493,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                    lineNumber: 473,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 472,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 346,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "detail-related",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "section-heading",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "Similar businesses"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                            lineNumber: 551,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "More demo listings in ",
                                                listing.category,
                                                " and ",
                                                listing.city,
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                            lineNumber: 552,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                    lineNumber: 550,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 549,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "related-grid",
                                children: related.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "related-card",
                                        onClick: ()=>onOpenRelated(item),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ListingThumbnail"], {
                                                listing: item,
                                                className: "related-thumb"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 563,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "related-body",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(item)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 565,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            item.locality,
                                                            ", ",
                                                            item.city
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 566,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "related-footer",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "related-price",
                                                                children: item.price
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 568,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "related-arrow",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                    size: 15,
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                    lineNumber: 569,
                                                                    columnNumber: 53
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                                lineNumber: 569,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                        lineNumber: 567,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                                lineNumber: 564,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.id, true, {
                                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                        lineNumber: 557,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                                lineNumber: 555,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/BusinessDetailPage.tsx",
                        lineNumber: 548,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/BusinessDetailPage.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/BusinessDetailPage.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
}
_s(BusinessDetailPage, "QRGf1XoNH5Qbg5pM93GwohFg+9k=");
_c = BusinessDetailPage;
var _c;
__turbopack_context__.k.register(_c, "BusinessDetailPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/CategoryIcon.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CategoryIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$basket$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBasket$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-basket.mjs [client] (ecmascript) <export default as ShoppingBasket>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$laptop$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Laptop$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/laptop.mjs [client] (ecmascript) <export default as Laptop>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/gift.mjs [client] (ecmascript) <export default as Gift>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scissors$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scissors$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/scissors.mjs [client] (ecmascript) <export default as Scissors>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bed$2d$double$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BedDouble$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bed-double.mjs [client] (ecmascript) <export default as BedDouble>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$utensils$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Utensils$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/utensils.mjs [client] (ecmascript) <export default as Utensils>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$pulse$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartPulse$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs [client] (ecmascript) <export default as HeartPulse>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.mjs [client] (ecmascript) <export default as House>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car.mjs [client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shirt$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shirt$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shirt.mjs [client] (ecmascript) <export default as Shirt>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$factory$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Factory$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/factory.mjs [client] (ecmascript) <export default as Factory>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hard$2d$hat$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HardHat$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/hard-hat.mjs [client] (ecmascript) <export default as HardHat>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2d$business$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BriefcaseBusiness$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase-business.mjs [client] (ecmascript) <export default as BriefcaseBusiness>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
;
;
;
const icons = {
    groceries: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$basket$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBasket$3e$__["ShoppingBasket"],
    electronics: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$laptop$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Laptop$3e$__["Laptop"],
    gifts: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__["Gift"],
    salons: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scissors$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Scissors$3e$__["Scissors"],
    hotels: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bed$2d$double$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BedDouble$3e$__["BedDouble"],
    restaurants: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$utensils$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Utensils$3e$__["Utensils"],
    healthcare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$pulse$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartPulse$3e$__["HeartPulse"],
    home: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__["House"],
    auto: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"],
    textile: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shirt$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shirt$3e$__["Shirt"],
    industrial: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$factory$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Factory$3e$__["Factory"],
    construction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hard$2d$hat$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HardHat$3e$__["HardHat"],
    education: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
    business: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2d$business$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BriefcaseBusiness$3e$__["BriefcaseBusiness"]
};
function CategoryIcon({ category, className = "" }) {
    const info = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].find((c)=>c.name === category);
    const Icon = icons[info.icon];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `category-icon ${className}`,
        style: {
            "--category-color": info.color
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/CategoryIcon.tsx",
            lineNumber: 8,
            columnNumber: 114
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/CategoryIcon.tsx",
        lineNumber: 8,
        columnNumber: 10
    }, this);
}
_c = CategoryIcon;
var _c;
__turbopack_context__.k.register(_c, "CategoryIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/CompareDialog.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CompareDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingMedia.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function CompareDialog({ businesses, onClose }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CompareDialog.useEffect": ()=>{
            const dialog = ref.current;
            if (dialog && !dialog.open) dialog.showModal();
        }
    }["CompareDialog.useEffect"], []);
    const rows = [
        [
            "Category",
            (listing)=>listing.category
        ],
        [
            "Business type",
            (listing)=>listing.type
        ],
        [
            "Location",
            (listing)=>`${listing.locality}, ${listing.city}`
        ],
        [
            "Sample rating",
            (listing)=>`${listing.rating.toFixed(1)} / 5`
        ],
        [
            "Sample reviews",
            (listing)=>String(listing.reviews)
        ],
        [
            "Products & services",
            (listing)=>listing.products.join(", ")
        ],
        [
            "Indicative price",
            (listing)=>listing.price
        ],
        [
            "Sample opening hours",
            (listing)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatBusinessHours"])(listing.hours)
        ],
        [
            "Minimum order",
            (listing)=>listing.moq ?? "Not specified"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
        ref: ref,
        className: "listing-dialog comparison-dialog",
        "aria-labelledby": "compare-heading",
        onClose: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dialog-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "compare-heading",
                                children: "Compare businesses"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CompareDialog.tsx",
                                lineNumber: 25,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Compare up to three fictional listings. Prices may use different units."
                            }, void 0, false, {
                                fileName: "[project]/src/components/CompareDialog.tsx",
                                lineNumber: 25,
                                columnNumber: 60
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/CompareDialog.tsx",
                        lineNumber: 25,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-label": "Close comparison",
                        className: "save-button",
                        onClick: ()=>ref.current?.close(),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/src/components/CompareDialog.tsx",
                            lineNumber: 26,
                            columnNumber: 104
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/CompareDialog.tsx",
                        lineNumber: 26,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CompareDialog.tsx",
                lineNumber: 24,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "compare-scroll",
                tabIndex: 0,
                role: "region",
                "aria-label": "Comparison table",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "comparison-table",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        scope: "col",
                                        children: "Feature"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CompareDialog.tsx",
                                        lineNumber: 30,
                                        columnNumber: 20
                                    }, this),
                                    businesses.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["VendorLogo"], {
                                                    listing: l,
                                                    size: "sm"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CompareDialog.tsx",
                                                    lineNumber: 30,
                                                    columnNumber: 94
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(l)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CompareDialog.tsx",
                                                    lineNumber: 30,
                                                    columnNumber: 129
                                                }, this)
                                            ]
                                        }, l.id, true, {
                                            fileName: "[project]/src/components/CompareDialog.tsx",
                                            lineNumber: 30,
                                            columnNumber: 67
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CompareDialog.tsx",
                                lineNumber: 30,
                                columnNumber: 16
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/CompareDialog.tsx",
                            lineNumber: 30,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: rows.map(([label, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "row",
                                            children: label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CompareDialog.tsx",
                                            lineNumber: 31,
                                            columnNumber: 59
                                        }, this),
                                        businesses.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                children: value(l)
                                            }, l.id, false, {
                                                fileName: "[project]/src/components/CompareDialog.tsx",
                                                lineNumber: 31,
                                                columnNumber: 106
                                            }, this))
                                    ]
                                }, label, true, {
                                    fileName: "[project]/src/components/CompareDialog.tsx",
                                    lineNumber: 31,
                                    columnNumber: 43
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CompareDialog.tsx",
                            lineNumber: 31,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CompareDialog.tsx",
                    lineNumber: 29,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/CompareDialog.tsx",
                lineNumber: 28,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CompareDialog.tsx",
        lineNumber: 23,
        columnNumber: 10
    }, this);
}
_s(CompareDialog, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = CompareDialog;
var _c;
__turbopack_context__.k.register(_c, "CompareDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ComparisonTray.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ComparisonTray
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/artwork.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function Thumbnail({ listing, remove, flight }) {
    _s();
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Thumbnail.useLayoutEffect": ()=>{
            const job = flight.current;
            const img = target.current;
            if (!img || job?.id !== listing.id) return;
            flight.current = null;
            const motion = matchMedia("(prefers-reduced-motion: reduce)");
            if (motion.matches) return;
            const to = img.getBoundingClientRect();
            const { from } = job;
            const copy = new Image();
            copy.src = job.src;
            copy.alt = "";
            copy.className = "compare-flight";
            Object.assign(copy.style, {
                left: to.left + "px",
                top: to.top + "px",
                width: to.width + "px",
                height: to.height + "px"
            });
            document.body.append(copy);
            const dx = from.left + from.width / 2 - to.left - to.width / 2;
            const dy = from.top + from.height / 2 - to.top - to.height / 2;
            const animation = copy.animate([
                {
                    transform: `translate(${dx}px,${dy}px) scale(${from.width / to.width},${from.height / to.height})`,
                    opacity: 0.8
                },
                {
                    transform: `translate(${dx * 0.55}px,${dy * 0.5 - 65}px) scale(2.1) rotate(-8deg)`,
                    opacity: 1
                },
                {
                    transform: "none",
                    opacity: 1
                }
            ], {
                duration: 530,
                easing: "cubic-bezier(.22,.65,.3,1)"
            });
            const finish = {
                "Thumbnail.useLayoutEffect.finish": ()=>{
                    copy.remove();
                    motion.removeEventListener("change", finish);
                }
            }["Thumbnail.useLayoutEffect.finish"];
            motion.addEventListener("change", finish);
            animation.onfinish = finish;
            return ({
                "Thumbnail.useLayoutEffect": ()=>{
                    animation.cancel();
                    finish();
                }
            })["Thumbnail.useLayoutEffect"];
        }
    }["Thumbnail.useLayoutEffect"], [
        flight,
        listing.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: remove,
        "aria-label": `Remove ${listing.name} from comparison`,
        title: listing.name,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                ref: target,
                src: listing.thumbnailUrl || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listingPhoto"])(listing),
                alt: "",
                width: "48",
                height: "48"
            }, void 0, false, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                size: 14,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ComparisonTray.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_s(Thumbnail, "CLCuP7BcrRQW/tF6qphhA4vSFvk=");
_c = Thumbnail;
function ComparisonTray({ items, flight, remove, clear, compare }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "selection-tray",
        "aria-label": "Comparison tray",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tray-thumbs",
                children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Thumbnail, {
                        listing: item,
                        remove: ()=>remove(item.id),
                        flight: flight
                    }, item.id, false, {
                        fileName: "[project]/src/components/ComparisonTray.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tray-caption",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            items.length,
                            " of ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_COMPARE"],
                            " selected"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ComparisonTray.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: items.length === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_COMPARE"] ? "Maximum reached. Remove a selection to choose another." : items.length === 1 ? "Select one more business to compare." : "Compare listings across categories and cities."
                    }, void 0, false, {
                        fileName: "[project]/src/components/ComparisonTray.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "tray-clear",
                onClick: clear,
                children: "Clear comparison"
            }, void 0, false, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "tray-compare",
                disabled: items.length < 2,
                onClick: compare,
                children: "Compare businesses"
            }, void 0, false, {
                fileName: "[project]/src/components/ComparisonTray.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ComparisonTray.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
_c1 = ComparisonTray;
var _c, _c1;
__turbopack_context__.k.register(_c, "Thumbnail");
__turbopack_context__.k.register(_c1, "ComparisonTray");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Directory.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CategoryGrid",
    ()=>CategoryGrid,
    "Directory",
    ()=>Directory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.mjs [client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs [client] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.mjs [client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/artwork.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CompareDialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CompareDialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingCard$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingCard.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ComparisonTray$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ComparisonTray.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
function CategoryGrid({ category, city, onCategory }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "directory-section",
        id: "categories",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Browse by category"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Explore everyday services and business supplies."
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "muted category-location",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                size: 16,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 34,
                                columnNumber: 51
                            }, this),
                            " ",
                            city || "All India"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "category-grid",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
                        className: `category-tile ${category === cat.name ? "active" : ""}`,
                        onClick: ()=>onCategory(cat.name),
                        "aria-pressed": category === cat.name,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "category-object",
                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["objectImage"])(cat.icon),
                                alt: "",
                                width: "114",
                                height: "100",
                                loading: "lazy"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: cat.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listings"].filter((l)=>l.category === cat.name && (!city || city === l.city)).length,
                                    " listings"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 46,
                                columnNumber: 13
                            }, this)
                        ]
                    }, cat.name, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Directory.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = CategoryGrid;
function SelectField({ label, value, onChange, options, empty }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "filter-field",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "select-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        "aria-label": label,
                        value: value,
                        onChange: (e)=>onChange(e.target.value),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: empty
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            options.map((o)=>{
                                const val = typeof o === "string" ? o : o.value;
                                const lbl = typeof o === "string" ? o : o.label;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: val,
                                    children: lbl
                                }, val, false, {
                                    fileName: "[project]/src/components/Directory.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Directory.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_c1 = SelectField;
const availabilityOptions = [
    {
        value: "in_stock",
        label: "In stock"
    },
    {
        value: "booking_open",
        label: "Booking open"
    },
    {
        value: "made_to_order",
        label: "Made to order"
    },
    {
        value: "on_enquiry",
        label: "On enquiry"
    }
];
const distanceOptions = [
    {
        value: "3",
        label: "Within 3 km"
    },
    {
        value: "5",
        label: "Within 5 km"
    },
    {
        value: "10",
        label: "Within 10 km"
    },
    {
        value: "15",
        label: "Within 15 km"
    }
];
function Directory({ filters, setFilters, savedIds, onSave, onOpen, onReset, onSearchSubmit, branchIds, onBranch, compareIds, setCompareIds }) {
    _s();
    const [visibleCount, setVisibleCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(9);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "Directory.useState": ()=>new Date()
    }["Directory.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Directory.useEffect": ()=>{
            const interval = window.setInterval({
                "Directory.useEffect.interval": ()=>setNow(new Date())
            }["Directory.useEffect.interval"], 15000);
            return ({
                "Directory.useEffect": ()=>window.clearInterval(interval)
            })["Directory.useEffect"];
        }
    }["Directory.useEffect"], []);
    const [filtersOpen, setFiltersOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [localQuery, setLocalQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(filters.query);
    const flight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const toggle = (id, photo)=>{
        if (photo?.naturalWidth && !compareIds.includes(id) && compareIds.length < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_COMPARE"]) {
            flight.current = {
                id,
                src: photo.currentSrc,
                from: photo.getBoundingClientRect()
            };
        }
        setCompareIds((ids)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["toggleComparison"])(ids, id));
    };
    const [compareOpen, setCompareOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const comparedBusinesses = compareIds.flatMap((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listings"].filter((l)=>l.id === id));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Directory.useEffect": ()=>{
            setLocalQuery(filters.query);
        }
    }["Directory.useEffect"], [
        filters.query
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Directory.useEffect": ()=>{
            setVisibleCount(9);
        }
    }["Directory.useEffect"], [
        filters
    ]);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Directory.useMemo[results]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["filterListings"])(filters, savedIds, now)
    }["Directory.useMemo[results]"], [
        filters,
        savedIds,
        now
    ]);
    const groups = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Directory.useMemo[groups]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["groupBranches"])(results)
    }["Directory.useMemo[groups]"], [
        results
    ]);
    const update = (patch)=>setFilters({
            ...filters,
            ...patch
        });
    const areas = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cities"].find((c)=>c.name === filters.city)?.areas ?? [];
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
        filters.sort !== "recommended"
    ].filter(Boolean).length;
    const active = activeCount > 0;
    function resetAll() {
        setLocalQuery("");
        onReset();
    }
    const sortLabel = {
        recommended: "Recommended",
        rating: "Top rated",
        reviews: "Most reviewed",
        name: "Name A–Z",
        price_asc: "Price: Low to High",
        price_desc: "Price: High to Low"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "directory-section results-section",
        id: "listings",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: filters.savedOnly ? "Saved businesses" : filters.category || "Explore businesses"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 195,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: filters.savedOnly ? "Your shortlist is stored on this device." : `Discover suppliers, shops and service providers ${filters.city ? `in ${filters.city}` : "across India"}.`
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "listing-demo",
                                children: "Marketplace demo. Businesses, ratings and prices are fictional."
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "secondary-button mobile-filter-toggle",
                        "aria-label": "Filters",
                        "aria-controls": "directory-filters",
                        "aria-expanded": filtersOpen,
                        onClick: ()=>setFiltersOpen(!filtersOpen),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this),
                            " Filters",
                            activeCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "filter-count",
                                children: activeCount
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 211,
                                columnNumber: 31
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 203,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "directory-layout",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        id: "directory-filters",
                        className: `filter-panel ${filtersOpen ? "filters-open" : ""}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "filter-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                                size: 17
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this),
                                            " Filters"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 218,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "text-button",
                                        onClick: resetAll,
                                        children: "Reset"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 221,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                className: "inline-search",
                                onSubmit: (e)=>{
                                    e.preventDefault();
                                    const cleaned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(localQuery);
                                    setLocalQuery(cleaned);
                                    update({
                                        query: cleaned
                                    });
                                    if (cleaned && onSearchSubmit) onSearchSubmit(cleaned);
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "search",
                                        maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUERY_LENGTH"],
                                        "aria-label": "Filter keywords",
                                        placeholder: "Search listings",
                                        value: localQuery,
                                        onChange: (e)=>setLocalQuery(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 236,
                                        columnNumber: 13
                                    }, this),
                                    localQuery && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": "Clear keyword filter",
                                        onClick: ()=>{
                                            setLocalQuery("");
                                            update({
                                                query: ""
                                            });
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Directory.tsx",
                                            lineNumber: 253,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 245,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Apply keyword filter",
                                        type: "submit",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Directory.tsx",
                                            lineNumber: 257,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 256,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 226,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "City",
                                value: filters.city,
                                onChange: (city)=>update({
                                        city,
                                        locality: ""
                                    }),
                                options: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cities"].map((c)=>c.name),
                                empty: "All India"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 261,
                                columnNumber: 11
                            }, this),
                            filters.city && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "Locality",
                                value: filters.locality,
                                onChange: (locality)=>update({
                                        locality
                                    }),
                                options: areas,
                                empty: "All localities"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 269,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "Category",
                                value: filters.category,
                                onChange: (category)=>update({
                                        category
                                    }),
                                options: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].map((c)=>c.name),
                                empty: "All categories"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 277,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "Business type",
                                value: filters.type,
                                onChange: (type)=>update({
                                        type
                                    }),
                                options: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["businessTypes"],
                                empty: "All business types"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 284,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "filter-group",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "filter-group-label",
                                        children: "Indicative price range (₹)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 293,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "filter-range-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                min: 0,
                                                inputMode: "numeric",
                                                "aria-label": "Minimum price",
                                                placeholder: "Min",
                                                value: filters.minPrice,
                                                onChange: (e)=>update({
                                                        minPrice: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 295,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: "–"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 304,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                min: 0,
                                                inputMode: "numeric",
                                                "aria-label": "Maximum price",
                                                placeholder: "Max",
                                                value: filters.maxPrice,
                                                onChange: (e)=>update({
                                                        maxPrice: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 305,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 294,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 292,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "filter-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Max MOQ (units / kg / pcs)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 318,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "filter-number-input",
                                        type: "number",
                                        min: 0,
                                        inputMode: "numeric",
                                        "aria-label": "Maximum MOQ",
                                        placeholder: "Any MOQ",
                                        value: filters.maxMoq,
                                        onChange: (e)=>update({
                                                maxMoq: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 319,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "Availability",
                                value: filters.availability,
                                onChange: (availability)=>update({
                                        availability: availability
                                    }),
                                options: availabilityOptions,
                                empty: "Any availability"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 331,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectField, {
                                label: "Distance (sample)",
                                value: filters.maxDistance,
                                onChange: (maxDistance)=>update({
                                        maxDistance
                                    }),
                                options: distanceOptions,
                                empty: "Any distance"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 339,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "check-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: filters.deliveryOnly,
                                        onChange: (e)=>update({
                                                deliveryOnly: e.target.checked
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 348,
                                        columnNumber: 13
                                    }, this),
                                    "Delivery available"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 347,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "check-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: filters.minRating,
                                        onChange: (e)=>update({
                                                minRating: e.target.checked
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 356,
                                        columnNumber: 13
                                    }, this),
                                    "Sample rating 4.0+"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 355,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "check-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: filters.openNow,
                                        onChange: (e)=>update({
                                                openNow: e.target.checked
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 364,
                                        columnNumber: 13
                                    }, this),
                                    "Open now (sample hours)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 363,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "check-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: filters.savedOnly,
                                        onChange: (e)=>update({
                                                savedOnly: e.target.checked
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 372,
                                        columnNumber: 13
                                    }, this),
                                    "Saved businesses only"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 371,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "filter-demo",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "demo-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 381,
                                        columnNumber: 13
                                    }, this),
                                    " Demo data only. Prices, MOQ, stock, delivery & distances are illustrative."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 380,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "results-main",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "results-toolbar",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "branch-count",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                role: "status",
                                                className: "result-count",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: results.length
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 388,
                                                        columnNumber: 15
                                                    }, this),
                                                    " ",
                                                    results.length === 1 ? "result" : "results",
                                                    filters.query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            " for “",
                                                            filters.query,
                                                            "”"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 389,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 387,
                                                columnNumber: 43
                                            }, this),
                                            groups.length < results.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    " · ",
                                                    groups.length,
                                                    " ",
                                                    groups.length === 1 ? "business" : "businesses"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 391,
                                                columnNumber: 48
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 387,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "sort-field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Sort by"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 394,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                "aria-label": "Sort listings",
                                                value: filters.sort,
                                                onChange: (e)=>update({
                                                        sort: e.target.value
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "recommended",
                                                        children: "Recommended"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 400,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "rating",
                                                        children: "Top rated"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "reviews",
                                                        children: "Most reviewed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 402,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "price_asc",
                                                        children: "Price: Low to High"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 403,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "price_desc",
                                                        children: "Price: High to Low"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 404,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "name",
                                                        children: "Name A–Z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Directory.tsx",
                                                        lineNumber: 405,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 395,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 407,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 393,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 386,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "discovery-quick-filters",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": filters.openNow,
                                        onClick: ()=>update({
                                                openNow: !filters.openNow
                                            }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 413,
                                                columnNumber: 15
                                            }, this),
                                            " Open now ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "· sample"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 413,
                                                columnNumber: 44
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 412,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": filters.minRating,
                                        onClick: ()=>update({
                                                minRating: !filters.minRating
                                            }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 416,
                                                columnNumber: 15
                                            }, this),
                                            " 4.0+ rated"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 415,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": filters.deliveryOnly,
                                        onClick: ()=>update({
                                                deliveryOnly: !filters.deliveryOnly
                                            }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                                size: 15
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 419,
                                                columnNumber: 15
                                            }, this),
                                            " Delivery"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 418,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-pressed": filters.availability === "in_stock",
                                        onClick: ()=>update({
                                                availability: filters.availability === "in_stock" ? "" : "in_stock"
                                            }),
                                        children: "In stock"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 421,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this),
                            active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "active-filters",
                                children: [
                                    filters.query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove keyword filter",
                                        onClick: ()=>{
                                            setLocalQuery("");
                                            update({
                                                query: ""
                                            });
                                        },
                                        children: [
                                            filters.query,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 435,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 433,
                                        columnNumber: 17
                                    }, this),
                                    filters.city && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove city filter",
                                        onClick: ()=>update({
                                                city: "",
                                                locality: ""
                                            }),
                                        children: [
                                            filters.city,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 441,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 439,
                                        columnNumber: 17
                                    }, this),
                                    filters.locality && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove locality filter",
                                        onClick: ()=>update({
                                                locality: ""
                                            }),
                                        children: [
                                            filters.locality,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 447,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 445,
                                        columnNumber: 17
                                    }, this),
                                    filters.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove category filter",
                                        onClick: ()=>update({
                                                category: ""
                                            }),
                                        children: [
                                            filters.category,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 453,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 451,
                                        columnNumber: 17
                                    }, this),
                                    filters.type && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove business type filter",
                                        onClick: ()=>update({
                                                type: ""
                                            }),
                                        children: [
                                            filters.type,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 459,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 457,
                                        columnNumber: 17
                                    }, this),
                                    (filters.minPrice || filters.maxPrice) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove price filter",
                                        onClick: ()=>update({
                                                minPrice: "",
                                                maxPrice: ""
                                            }),
                                        children: [
                                            "₹",
                                            filters.minPrice || "0",
                                            "–₹",
                                            filters.maxPrice || "∞",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 465,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 463,
                                        columnNumber: 17
                                    }, this),
                                    filters.maxMoq && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove MOQ filter",
                                        onClick: ()=>update({
                                                maxMoq: ""
                                            }),
                                        children: [
                                            "MOQ ≤ ",
                                            filters.maxMoq,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 471,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 469,
                                        columnNumber: 17
                                    }, this),
                                    filters.availability && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove availability filter",
                                        onClick: ()=>update({
                                                availability: ""
                                            }),
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["availabilityLabels"][filters.availability],
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 477,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 475,
                                        columnNumber: 17
                                    }, this),
                                    filters.maxDistance && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove distance filter",
                                        onClick: ()=>update({
                                                maxDistance: ""
                                            }),
                                        children: [
                                            "Within ",
                                            filters.maxDistance,
                                            " km",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 483,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 481,
                                        columnNumber: 17
                                    }, this),
                                    filters.deliveryOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove delivery filter",
                                        onClick: ()=>update({
                                                deliveryOnly: false
                                            }),
                                        children: [
                                            "Delivery",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 489,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 487,
                                        columnNumber: 17
                                    }, this),
                                    filters.minRating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove rating filter",
                                        onClick: ()=>update({
                                                minRating: false
                                            }),
                                        children: [
                                            "4.0+ rating",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 495,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 493,
                                        columnNumber: 17
                                    }, this),
                                    filters.openNow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove open now filter",
                                        onClick: ()=>update({
                                                openNow: false
                                            }),
                                        children: [
                                            "Open now",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 501,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 499,
                                        columnNumber: 17
                                    }, this),
                                    filters.savedOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove saved filter",
                                        onClick: ()=>update({
                                                savedOnly: false
                                            }),
                                        children: [
                                            "Saved",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 507,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 505,
                                        columnNumber: 17
                                    }, this),
                                    filters.sort !== "recommended" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        "aria-label": "Remove sort",
                                        onClick: ()=>update({
                                                sort: "recommended"
                                            }),
                                        children: [
                                            sortLabel[filters.sort],
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 513,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 511,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: resetAll,
                                        className: "clear-filters",
                                        children: "Clear all"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 516,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 431,
                                columnNumber: 13
                            }, this),
                            groups.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "listing-grid",
                                        children: groups.slice(0, visibleCount).map(({ name, branches })=>{
                                            const listing = branches.find((item)=>item.id === branchIds[name]) ?? branches[0];
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingCard$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                                listing: listing,
                                                branches: branches,
                                                onBranch: (id)=>onBranch(name, id),
                                                now: now,
                                                saved: savedIds.includes(listing.id),
                                                compared: compareIds.includes(listing.id),
                                                compareFull: compareIds.length >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_COMPARE"],
                                                onCompare: (photo)=>toggle(listing.id, photo),
                                                onSave: ()=>onSave(listing.id),
                                                onOpen: (enquiry)=>onOpen(listing, enquiry)
                                            }, name, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 527,
                                                columnNumber: 26
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 524,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "load-more",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Showing ",
                                                    Math.min(visibleCount, groups.length),
                                                    " of ",
                                                    groups.length,
                                                    " ",
                                                    groups.length === 1 ? "business" : "businesses"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 543,
                                                columnNumber: 17
                                            }, this),
                                            visibleCount < groups.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "secondary-button",
                                                onClick: ()=>setVisibleCount((n)=>n + 9),
                                                children: "Load more listings"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Directory.tsx",
                                                lineNumber: 547,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 542,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 523,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "empty-results",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                        size: 32
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 555,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: filters.savedOnly ? "No saved matches" : "No matching listings"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 556,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: filters.savedOnly ? "Save a business using the bookmark button, or remove your other filters." : "Try another keyword, broaden your price or MOQ range, or clear your filters."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 557,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "primary-button",
                                        onClick: resetAll,
                                        children: "Browse all businesses"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Directory.tsx",
                                        lineNumber: 562,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Directory.tsx",
                                lineNumber: 554,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Directory.tsx",
                        lineNumber: 385,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            compareIds.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ComparisonTray$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                items: comparedBusinesses,
                flight: flight,
                remove: toggle,
                clear: ()=>setCompareIds([]),
                compare: ()=>setCompareOpen(true)
            }, void 0, false, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 571,
                columnNumber: 9
            }, this),
            compareOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CompareDialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                businesses: comparedBusinesses,
                onClose: ()=>setCompareOpen(false)
            }, void 0, false, {
                fileName: "[project]/src/components/Directory.tsx",
                lineNumber: 574,
                columnNumber: 23
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Directory.tsx",
        lineNumber: 192,
        columnNumber: 5
    }, this);
}
_s(Directory, "e6jpQVcCnbBtN3gwgFB9owZrxLU=");
_c2 = Directory;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "CategoryGrid");
__turbopack_context__.k.register(_c1, "SelectField");
__turbopack_context__.k.register(_c2, "Directory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/FeaturedBusinesses.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FeaturedBusinesses
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/tag.mjs [client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.mjs [client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingMedia.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function FeaturedBusinesses({ city, savedIds, onSave, onOpenBusiness, onSeeAll }) {
    _s();
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("featured");
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FeaturedBusinesses.useMemo[items]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getFeaturedListings"])(activeTab, city, 8)
    }["FeaturedBusinesses.useMemo[items]"], [
        activeTab,
        city
    ]);
    const currentMeta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["featuredTabs"].find((tab)=>tab.id === activeTab);
    function scrollTrack(direction) {
        const el = trackRef.current;
        if (!el) return;
        el.scrollBy({
            left: direction * Math.max(290, el.clientWidth * 0.72),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "directory-section featured-section",
        id: "featured",
        "aria-labelledby": "featured-heading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "featured-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "featured-eyebrow",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        size: 13,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Demo recommendations · Not verified or sponsored"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 42,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "featured-heading",
                                children: "Discover featured businesses"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    currentMeta.description,
                                    city && activeTab === "nearby" ? ` Focused on ${city}.` : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "featured-controls",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "featured-see-all",
                                onClick: ()=>onSeeAll(activeTab),
                                children: [
                                    "See all ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 50,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "carousel-nav",
                                "aria-label": "Scroll featured businesses",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>scrollTrack(-1),
                                        "aria-label": "Previous featured businesses",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>scrollTrack(1),
                                        "aria-label": "Next featured businesses",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "featured-tabs",
                role: "tablist",
                "aria-label": "Featured collections",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["featuredTabs"].map((tab)=>{
                    const label = tab.id === "nearby" && city ? `Near ${city}` : tab.label;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": activeTab === tab.id,
                        className: `featured-tab ${activeTab === tab.id ? "is-active" : ""}`,
                        onClick: ()=>{
                            setActiveTab(tab.id);
                            if (trackRef.current) trackRef.current.scrollLeft = 0;
                        },
                        children: label
                    }, tab.id, false, {
                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                        lineNumber: 67,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "featured-track",
                ref: trackRef,
                children: items.map((listing)=>{
                    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
                    const saved = savedIds.includes(listing.id);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "atrio-card",
                        "data-id": listing.id,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "atrio-media-link",
                                onClick: ()=>onOpenBusiness(listing),
                                "aria-label": `View ${displayName} details`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ListingThumbnail"], {
                                    listing: listing,
                                    className: "atrio-thumb",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "atrio-thumb-cat",
                                        children: listing.category
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 97,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                    lineNumber: 96,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 90,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "atrio-card-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["VendorLogo"], {
                                        listing: listing,
                                        size: "md"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 101,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "atrio-card-identity",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "atrio-name",
                                                onClick: ()=>onOpenBusiness(listing),
                                                children: displayName
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 103,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "atrio-badges",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "atrio-type-pill",
                                                        children: listing.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                        lineNumber: 107,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "atrio-rating-pill",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                size: 11,
                                                                fill: "currentColor",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                                lineNumber: 109,
                                                                columnNumber: 23
                                                            }, this),
                                                            " ",
                                                            listing.rating.toFixed(1)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                        lineNumber: 108,
                                                        columnNumber: 21
                                                    }, this),
                                                    activeTab === "recent" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "atrio-context-pill",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                size: 10,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                                lineNumber: 113,
                                                                columnNumber: 25
                                                            }, this),
                                                            " ",
                                                            listing.addedDaysAgo,
                                                            "d ago"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                        lineNumber: 112,
                                                        columnNumber: 23
                                                    }, this),
                                                    activeTab === "nearby" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "atrio-context-pill",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                size: 10,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                                lineNumber: 118,
                                                                columnNumber: 25
                                                            }, this),
                                                            " ~",
                                                            listing.distanceKm,
                                                            " km"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                        lineNumber: 117,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 106,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 102,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `save-button atrio-save ${saved ? "is-saved" : ""}`,
                                        onClick: ()=>onSave(listing.id),
                                        "aria-label": `${saved ? "Remove saved" : "Save"} ${listing.name}`,
                                        "aria-pressed": saved,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                                            size: 16,
                                            fill: saved ? "currentColor" : "none"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                            lineNumber: 130,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 123,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 100,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "atrio-meta-list",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
                                                size: 13,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 136,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: listing.products.slice(0, 3).join(", ")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 137,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 135,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                size: 13,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 140,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    listing.locality,
                                                    ", ",
                                                    listing.city
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 141,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 139,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                                size: 13,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 144,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    listing.moq ? `MOQ ${listing.moq}` : "Flexible qty",
                                                    " · ",
                                                    listing.deliveryAvailable ? "Delivery available" : "In-person service"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 145,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 143,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 134,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "atrio-cta",
                                onClick: ()=>onOpenBusiness(listing),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: listing.price
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 154,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "atrio-cta-action",
                                        children: [
                                            "View details ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                size: 15,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                                lineNumber: 156,
                                                columnNumber: 32
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                        lineNumber: 155,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                                lineNumber: 153,
                                columnNumber: 15
                            }, this)
                        ]
                    }, `${activeTab}-${listing.id}`, true, {
                        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                        lineNumber: 89,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/FeaturedBusinesses.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FeaturedBusinesses.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(FeaturedBusinesses, "SoLOnriR7RR9YTqmt863Br0PXjI=");
_c = FeaturedBusinesses;
var _c;
__turbopack_context__.k.register(_c, "FeaturedBusinesses");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Footer.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.mjs [client] (ecmascript) <export default as Phone>");
;
;
;
function Footer({ onNavigate }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        onClick: (e)=>{
            if (!onNavigate || !(e.target instanceof Element) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const anchor = e.target.closest('a[href^="#"]');
            if (anchor) {
                e.preventDefault();
                onNavigate(anchor.hash);
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "columns",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#market",
                                title: "ZONE Marketplace",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
                                    className: "word",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 28,
                                            columnNumber: 15
                                        }, this),
                                        "IDZONE"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 27,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Discover products, services and suppliers through ZONE Marketplace, powered by IDZONE."
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "badges",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://www.xyloinc.com/",
                                        title: "",
                                        children: "XYLOINC Technology Pvt Ltd ↗"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 33,
                                        columnNumber: 13
                                    }, this),
                                    "Certified Partner · XYLO4AI"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Contact Us"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "tel:+91 90801 57234",
                                title: "+91 90801 57234",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 42,
                                        columnNumber: 13
                                    }, this),
                                    " +91 90801 57234"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "tel:+12233121415",
                                title: "+1 (223) 312-1415",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    " +1 (223) 312-1415"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "mailto:admin@idzone.in",
                                title: "admin@idzone.in",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 48,
                                        columnNumber: 13
                                    }, this),
                                    " admin@idzone.in"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 51,
                                        columnNumber: 13
                                    }, this),
                                    " No.99/100, Vinayagar kovil street, Sivananda Colony, Tatabad, Coimbatore, Tamil Nadu 641002"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Marketplace"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#categories",
                                children: "Browse Categories"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#listings",
                                children: "Find Businesses"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#0",
                                children: "About Marketplace"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#1",
                                children: "About Vendors"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#2",
                                children: "About Customers"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#3",
                                children: "ZONE Coins"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "We are available at"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "apps",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://apps.apple.com/in/app/idzone/id6754559764",
                                        title: "iOS",
                                        children: "iOS"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://play.google.com/store/apps/details?id=com.xyloinc.idzone&hl=en_IN",
                                        title: "Android",
                                        children: "Android"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Follow us"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "social",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://x.com/Idzone_in",
                                        title: "X",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                stroke: "currentColor",
                                                fill: "currentColor",
                                                strokeWidth: "0",
                                                role: "img",
                                                viewBox: "0 0 24 24",
                                                height: "18",
                                                width: "18",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 90,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 80,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "X"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 92,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://www.instagram.com/idzone.in/",
                                        title: "Instagram",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                xmlns: "http://www.w3.org/2000/svg",
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "lucide lucide-instagram",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                        width: "20",
                                                        height: "20",
                                                        x: "2",
                                                        y: "2",
                                                        rx: "5",
                                                        ry: "5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.tsx",
                                                        lineNumber: 108,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.tsx",
                                                        lineNumber: 109,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                        x1: "17.5",
                                                        x2: "17.51",
                                                        y1: "6.5",
                                                        y2: "6.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.tsx",
                                                        lineNumber: 110,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 95,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Instagram"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 112,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://www.threads.com/@idzone.in",
                                        title: "Threads",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                stroke: "currentColor",
                                                fill: "currentColor",
                                                strokeWidth: "0",
                                                role: "img",
                                                viewBox: "0 0 24 24",
                                                height: "18",
                                                width: "18",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 125,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 115,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Threads"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 127,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://www.youtube.com/channel/UC4hnpye6jmuNrQ6XlsDlYwg",
                                        title: "YouTube",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                stroke: "currentColor",
                                                fill: "currentColor",
                                                strokeWidth: "0",
                                                role: "img",
                                                viewBox: "0 0 24 24",
                                                height: "18",
                                                width: "18",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 140,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 130,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "YouTube"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 142,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 129,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "https://www.facebook.com/profile.php?id=61564955674573",
                                        title: "Facebook",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                stroke: "currentColor",
                                                fill: "currentColor",
                                                strokeWidth: "0",
                                                role: "img",
                                                viewBox: "0 0 24 24",
                                                height: "18",
                                                width: "18",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 155,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 145,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Facebook"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 157,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Footer.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "legal",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "© 2026 IDZONE — All Rights Reserved."
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "All directory listings are fictional demo data."
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://idzone.in/termsofservice",
                        title: "Terms of Service",
                        children: "Terms of Service"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    " ",
                    "|",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://idzone.in/refundcancellationpolicy",
                        title: "Refund and Cancellation Policy",
                        children: "Refund and Cancellation Policy"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    " ",
                    "|",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://idzone.in/privacypolicy",
                        title: "Privacy Policy",
                        children: "Privacy Policy"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Footer.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Hero.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$complex$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-complex.mjs [client] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$2x2$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid2X2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/grid-2x2.mjs [client] (ecmascript) <export default as Grid2X2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/tag.mjs [client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SectorStage$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SectorStage.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sectors.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$categories$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/categories.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
function Hero({ scene, onScene, query, setQuery, city, setCity, recentSearches, onClearRecent, onSearch, onApplySuggestion, onOpenBusiness, onCategory, onBrowseCategories }) {
    _s();
    const palette = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"][scene];
    const [panelOpen, setPanelOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const searchInput = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Hero.useEffect": ()=>{
            function handleOutside(event) {
                if (wrapRef.current && !wrapRef.current.contains(event.target)) {
                    setPanelOpen(false);
                    setActiveIndex(-1);
                }
            }
            document.addEventListener("pointerdown", handleOutside);
            document.addEventListener("focusin", handleOutside);
            return ({
                "Hero.useEffect": ()=>{
                    document.removeEventListener("pointerdown", handleOutside);
                    document.removeEventListener("focusin", handleOutside);
                }
            })["Hero.useEffect"];
        }
    }["Hero.useEffect"], []);
    const suggestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Hero.useMemo[suggestions]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getSearchSuggestions"])(query, city)
    }["Hero.useMemo[suggestions]"], [
        query,
        city
    ]);
    const showAutocomplete = panelOpen && Boolean(query.trim()) && suggestions.length > 0;
    const showDiscovery = panelOpen && !query.trim();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Hero.useEffect": ()=>{
            if (showAutocomplete && activeIndex >= 0) {
                document.getElementById(`suggestion-${activeIndex}`)?.scrollIntoView({
                    block: "nearest",
                    behavior: "instant"
                });
            }
        }
    }["Hero.useEffect"], [
        showAutocomplete,
        activeIndex
    ]);
    function selectSuggestion(item) {
        setPanelOpen(false);
        setActiveIndex(-1);
        if (item.kind === "business" && item.listingId) {
            onOpenBusiness(item.listingId);
            return;
        }
        onApplySuggestion({
            query: item.query,
            category: item.kind === "product" ? undefined : item.category,
            type: item.type
        });
    }
    function handleKeyDown(event) {
        if (!showAutocomplete) {
            if (event.key === "Escape") setPanelOpen(false);
            return;
        }
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((idx)=>(idx + 1) % suggestions.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((idx)=>idx <= 0 ? suggestions.length - 1 : idx - 1);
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
    function SuggestionIcon({ kind }) {
        if (kind === "category") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$2x2$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid2X2$3e$__["Grid2X2"], {
            size: 15,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/Hero.tsx",
            lineNumber: 134,
            columnNumber: 37
        }, this);
        if (kind === "supplier_type") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$complex$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
            size: 15,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/Hero.tsx",
            lineNumber: 135,
            columnNumber: 42
        }, this);
        if (kind === "business") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$complex$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
            size: 15,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/Hero.tsx",
            lineNumber: 136,
            columnNumber: 37
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
            size: 15,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/Hero.tsx",
            lineNumber: 137,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "hero",
                id: "market",
                "data-scene": palette.word,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SectorStage$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                    scene: scene,
                    onScene: onScene,
                    city: city,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero-topline",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    className: "hero-disclosure",
                                    children: "Demo · Fictional listings"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Hero.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                "aria-label": "ZONE Marketplace",
                                children: [
                                    "ZONE ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/components/Hero.tsx",
                                        lineNumber: 149,
                                        columnNumber: 20
                                    }, this),
                                    "Marketplace"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 148,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Find local shops, suppliers and services across India."
                            }, void 0, false, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero-search-controls",
                                ref: wrapRef,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        className: "hero-search-form",
                                        onSubmit: (e)=>{
                                            e.preventDefault();
                                            setPanelOpen(false);
                                            setActiveIndex(-1);
                                            onSearch();
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "hero-city",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                        size: 18,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 165,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        "aria-label": "Search city",
                                                        value: city,
                                                        onFocus: ()=>{
                                                            setPanelOpen(false);
                                                            setActiveIndex(-1);
                                                        },
                                                        onChange: (e)=>setCity(e.target.value),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                children: "All India"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 175,
                                                                columnNumber: 21
                                                            }, this),
                                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cities"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    children: c.name
                                                                }, c.name, false, {
                                                                    fileName: "[project]/src/components/Hero.tsx",
                                                                    lineNumber: 177,
                                                                    columnNumber: 23
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 166,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                        size: 15,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 180,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 164,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                ref: searchInput,
                                                type: "search",
                                                maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUERY_LENGTH"],
                                                value: query,
                                                onChange: (e)=>{
                                                    setQuery(e.target.value);
                                                    setPanelOpen(true);
                                                    setActiveIndex(-1);
                                                },
                                                onFocus: ()=>setPanelOpen(true),
                                                onClick: ()=>setPanelOpen(true),
                                                onKeyDown: handleKeyDown,
                                                "aria-label": "Search marketplace",
                                                "aria-expanded": showAutocomplete || showDiscovery,
                                                "aria-controls": showAutocomplete || showDiscovery ? "hero-search-panel" : undefined,
                                                "aria-activedescendant": showAutocomplete && activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined,
                                                "aria-autocomplete": "list",
                                                autoComplete: "off",
                                                placeholder: "Try “cotton fabric”"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 182,
                                                columnNumber: 17
                                            }, this),
                                            query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "hero-search-clear",
                                                "aria-label": "Clear search query",
                                                onClick: ()=>{
                                                    searchInput.current?.focus();
                                                    setQuery("");
                                                    setActiveIndex(-1);
                                                    setPanelOpen(true);
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    size: 16,
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Hero.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 208,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "hero-search-submit",
                                                type: "submit",
                                                "aria-label": "Search",
                                                children: "Search"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 222,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Hero.tsx",
                                        lineNumber: 155,
                                        columnNumber: 15
                                    }, this),
                                    (showAutocomplete || showDiscovery) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        id: "hero-search-panel",
                                        className: "search-dropdown",
                                        role: showAutocomplete ? "listbox" : "region",
                                        "aria-label": showAutocomplete ? "Search suggestions" : "Recent and popular searches",
                                        children: [
                                            showAutocomplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "search-dropdown-group",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "search-dropdown-label",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                                size: 12,
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 239,
                                                                columnNumber: 25
                                                            }, this),
                                                            " Suggestions"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 238,
                                                        columnNumber: 23
                                                    }, this),
                                                    suggestions.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            id: `suggestion-${idx}`,
                                                            role: "option",
                                                            "aria-selected": idx === activeIndex,
                                                            className: `search-suggestion-item ${idx === activeIndex ? "is-active" : ""}`,
                                                            onMouseDown: (e)=>e.preventDefault(),
                                                            onClick: ()=>selectSuggestion(item),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "suggestion-icon",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SuggestionIcon, {
                                                                        kind: item.kind
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 253,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Hero.tsx",
                                                                    lineNumber: 252,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "suggestion-copy",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            children: item.label
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/Hero.tsx",
                                                                            lineNumber: 256,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: item.subtitle
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/Hero.tsx",
                                                                            lineNumber: 257,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/Hero.tsx",
                                                                    lineNumber: 255,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    size: 14,
                                                                    className: "suggestion-arrow",
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Hero.tsx",
                                                                    lineNumber: 259,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, item.id, true, {
                                                            fileName: "[project]/src/components/Hero.tsx",
                                                            lineNumber: 242,
                                                            columnNumber: 25
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 237,
                                                columnNumber: 21
                                            }, this),
                                            showDiscovery && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    recentSearches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "search-dropdown-group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "search-dropdown-header",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "search-dropdown-label",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                size: 12,
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                                lineNumber: 271,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            " Recent searches"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 270,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "search-clear-recent",
                                                                        onMouseDown: (e)=>e.preventDefault(),
                                                                        onClick: onClearRecent,
                                                                        children: "Clear"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 273,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 269,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "search-chip-list",
                                                                children: recentSearches.map((term)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "search-chip is-recent",
                                                                        onMouseDown: (e)=>e.preventDefault(),
                                                                        onClick: ()=>{
                                                                            setPanelOpen(false);
                                                                            setQuery(term);
                                                                            onSearch(term);
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                size: 12,
                                                                                "aria-hidden": "true"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                                lineNumber: 295,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            " ",
                                                                            term
                                                                        ]
                                                                    }, term, true, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 284,
                                                                        columnNumber: 31
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 282,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 268,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "search-dropdown-group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "search-dropdown-label",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                        size: 12,
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 303,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " Popular product searches"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 302,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "search-chip-list",
                                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["popularSearches"].map((term)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        className: "search-chip",
                                                                        onMouseDown: (e)=>e.preventDefault(),
                                                                        onClick: ()=>{
                                                                            setPanelOpen(false);
                                                                            setQuery(term);
                                                                            onSearch(term);
                                                                        },
                                                                        children: term
                                                                    }, term, false, {
                                                                        fileName: "[project]/src/components/Hero.tsx",
                                                                        lineNumber: 307,
                                                                        columnNumber: 29
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Hero.tsx",
                                                                lineNumber: 305,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Hero.tsx",
                                                        lineNumber: 301,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Hero.tsx",
                                                lineNumber: 266,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Hero.tsx",
                                        lineNumber: 228,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "window-action",
                                type: "button",
                                onClick: ()=>onCategory(palette.category),
                                children: [
                                    "Explore ",
                                    palette.name.toLowerCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 329,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Hero.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/Hero.tsx",
                    lineNumber: 143,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Hero.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-shortcuts",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero-popular-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "popular-label",
                                children: "Popular:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 341,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$categories$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["popularCategories"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>onCategory(category),
                                    children: category
                                }, category, false, {
                                    fileName: "[project]/src/components/Hero.tsx",
                                    lineNumber: 343,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Hero.tsx",
                        lineNumber: 340,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "browse-categories-btn",
                                onClick: onBrowseCategories,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$2x2$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid2X2$3e$__["Grid2X2"], {
                                        size: 17,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Hero.tsx",
                                        lineNumber: 350,
                                        columnNumber: 13
                                    }, this),
                                    "Browse Categories"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 349,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "hero-requirement-link",
                                href: "#requirements",
                                children: [
                                    "Have a specific requirement? ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 16,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Hero.tsx",
                                        lineNumber: 354,
                                        columnNumber: 42
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 353,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Hero.tsx",
                        lineNumber: 348,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Hero.tsx",
                lineNumber: 339,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "demo-notice",
                role: "note",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                size: 20,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Hero.tsx",
                                lineNumber: 360,
                                columnNumber: 11
                            }, this),
                            " Marketplace demo"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Hero.tsx",
                        lineNumber: 359,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Businesses, ratings and prices are fictional. Enquiries stay on this device."
                    }, void 0, false, {
                        fileName: "[project]/src/components/Hero.tsx",
                        lineNumber: 362,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Hero.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Hero.tsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
_s(Hero, "HDwbTU1/eJmBTcda/FeP1mBFLxg=");
_c = Hero;
var _c;
__turbopack_context__.k.register(_c, "Hero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ListingCard.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ListingCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingMedia.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
const panelColors = {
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
    "Business Services": "#103643"
};
function ListingCard({ listing, branches, onBranch, now, saved, onSave, onOpen, compared, compareFull, onCompare }) {
    _s();
    const [peek, setPeek] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const media = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const more = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useId"])();
    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const { value, unit } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parsePriceParts"])(listing.price);
    const open = expanded || peek;
    function tilt(event) {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        });
    }
    function dismiss() {
        setPeek(false);
        setExpanded(false);
        if (panel.current?.contains(document.activeElement)) more.current?.focus();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "listing-card",
        "aria-label": displayName,
        "data-id": listing.id,
        "data-category": listing.category,
        "data-city": listing.city,
        style: {
            "--panel": panelColors[listing.category]
        },
        onPointerEnter: (event)=>{
            if (event.pointerType === "mouse") setPeek(true);
        },
        onPointerMove: tilt,
        onPointerLeave: (event)=>{
            setPeek(false);
            event.currentTarget.style.removeProperty("--turn-x");
            event.currentTarget.style.removeProperty("--turn-y");
        },
        onKeyDown: (event)=>{
            if (open && event.key === "Escape") {
                event.preventDefault();
                dismiss();
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "branch-shot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: media,
                        type: "button",
                        className: "card-media-link",
                        onClick: ()=>onOpen(false),
                        title: "View full business details",
                        "aria-label": `Open details for ${listing.name}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ListingThumbnail"], {
                            listing: listing
                        }, void 0, false, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "save-button branch-save",
                        onClick: onSave,
                        "aria-label": `${saved ? "Remove saved" : "Save"} ${listing.name}`,
                        "aria-pressed": saved,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                            size: 20,
                            fill: saved ? "currentColor" : "none",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingCard.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "branch-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ListingHeading"], {
                        listing: listing,
                        onClick: ()=>onOpen(false)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "branch-offer",
                        children: listing.offer
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "branch-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "branch-place",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        size: 15,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            listing.locality,
                                            ","
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this),
                                    branches.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "branch-picker",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: listing.city
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ListingCard.tsx",
                                                lineNumber: 147,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                size: 15,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ListingCard.tsx",
                                                lineNumber: 148,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                "aria-label": `Change city for ${displayName}`,
                                                value: listing.id,
                                                onChange: (event)=>onBranch(event.target.value),
                                                children: branches.map((branch)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: branch.id,
                                                        children: branch.city
                                                    }, branch.id, false, {
                                                        fileName: "[project]/src/components/ListingCard.tsx",
                                                        lineNumber: 155,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ListingCard.tsx",
                                                lineNumber: 149,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 146,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: listing.city
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 162,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "listing-rating",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                size: 15,
                                                fill: "currentColor",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ListingCard.tsx",
                                                lineNumber: 167,
                                                columnNumber: 15
                                            }, this),
                                            listing.rating.toFixed(1)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "(",
                                            listing.reviews,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "branch-price",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    unit && "From ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ListingCard.tsx",
                                        lineNumber: 176,
                                        columnNumber: 13
                                    }, this),
                                    unit && ` / ${unit}`
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 174,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 179,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "branch-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onOpen(true),
                                children: "Enquire"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                ref: more,
                                "aria-controls": panelId,
                                "aria-expanded": open,
                                onClick: toggleDetails,
                                children: expanded ? "Less" : "More"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ListingCard.tsx",
                                lineNumber: 185,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ListingCard.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingCard.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "branch-overlay",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: panel,
                    className: "branch-panel",
                    id: panelId,
                    inert: !open,
                    "data-open": open,
                    onFocus: ()=>setExpanded(true),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "branch-kind",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: listing.type
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 206,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        listing.category,
                                        " · ~",
                                        listing.distanceKm,
                                        " km (sample)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 207,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 205,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: listing.products.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: product
                                }, product, false, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "branch-facts",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        listing.deliveryAvailable ? "Delivery available" : "Delivery unavailable",
                                        " ·",
                                        " ",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["availabilityLabels"][listing.availability]
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 217,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Replies: ",
                                        listing.response.toLowerCase()
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 221,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isOpenNow"])(listing, now) ? "Open now" : "Closed now",
                                        " (sample hours)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 222,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 216,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "compare-check",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    checked: compared,
                                    disabled: compareFull && !compared,
                                    onChange: ()=>onCompare(media.current?.querySelector("img") ?? null),
                                    "aria-label": `Compare ${listing.name}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ListingCard.tsx",
                                    lineNumber: 225,
                                    columnNumber: 13
                                }, this),
                                "Compare"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ListingCard.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ListingCard.tsx",
                    lineNumber: 197,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ListingCard.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingCard.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, this);
}
_s(ListingCard, "eYcWV1xMYBqMR0Vd6KNimwG8Iz4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = ListingCard;
var _c;
__turbopack_context__.k.register(_c, "ListingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ListingMedia.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GallerySlideView",
    ()=>GallerySlideView,
    "ListingHeading",
    ()=>ListingHeading,
    "ListingMetaLabels",
    ()=>ListingMetaLabels,
    "ListingThumbnail",
    ()=>ListingThumbnail,
    "ListingThumbnailFallback",
    ()=>ListingThumbnailFallback,
    "VendorLogo",
    ()=>VendorLogo,
    "VerifiedBadge",
    ()=>VerifiedBadge,
    "categoryThumbnails",
    ()=>categoryThumbnails,
    "getListingGallerySlides",
    ()=>getListingGallerySlides
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$badge$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BadgeCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/badge-check.mjs [client] (ecmascript) <export default as BadgeCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.mjs [client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield.mjs [client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.mjs [client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/artwork.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CategoryIcon$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CategoryIcon.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/groceries.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/groceries.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/salons.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/salons.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/healthcare.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/healthcare.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/automobiles.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/automobiles.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/construction.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/construction.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/thumbnails/business-services.jpg.mjs { IMAGE => "[project]/src/assets/thumbnails/business-services.jpg (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
const categoryThumbnails = {
    Groceries: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$groceries$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
    Salons: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$salons$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
    Healthcare: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$healthcare$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
    Automobiles: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$automobiles$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
    Construction: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$construction$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
    "Business Services": __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$thumbnails$2f$business$2d$services$2e$jpg__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src
};
function getCategoryMeta(category) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].find((item)=>item.name === category);
}
function VendorLogo({ listing, size = "md", className = "" }) {
    _s();
    const [failedUrl, setFailedUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const meta = getCategoryMeta(listing.category);
    const initials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getVendorInitials"])(listing.name);
    const logoSrc = listing.logoUrl?.trim() || "";
    const showImage = Boolean(logoSrc) && failedUrl !== logoSrc;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `vendor-logo vendor-logo-${size} ${className}`,
        style: {
            "--vendor-accent": meta.color
        },
        "aria-hidden": "true",
        children: showImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: logoSrc,
            alt: "",
            loading: "lazy",
            decoding: "async",
            onError: ()=>setFailedUrl(logoSrc)
        }, void 0, false, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 63,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "vendor-logo-initials",
            children: initials
        }, void 0, false, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 71,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s(VendorLogo, "d0PfDjTyuRIety+e4y+AtD9Vc3M=");
_c = VendorLogo;
function ListingThumbnailFallback({ category, compact = false, eyebrow, title }) {
    const meta = getCategoryMeta(category);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `listing-media-fallback ${compact ? "is-compact" : ""}`,
        role: "img",
        "aria-label": `${title ?? category} illustration`,
        style: {
            "--category-color": meta.color
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fallback-orb fallback-orb-a",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fallback-orb fallback-orb-b",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fallback-grid",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fallback-medallion",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CategoryIcon$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        category: category,
                        className: "fallback-icon"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "fallback-label",
                        children: eyebrow ?? category
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    title && !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: "fallback-title",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 102,
                        columnNumber: 31
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
_c1 = ListingThumbnailFallback;
function ListingThumbnail({ listing, className = "", eager = false, children }) {
    _s1();
    const [failedSrcs, setFailedSrcs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const meta = getCategoryMeta(listing.category);
    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const primarySrc = listing.thumbnailUrl?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listingPhoto"])(listing);
    const categorySrc = categoryThumbnails[listing.category] || "";
    const resolvedSrc = [
        primarySrc,
        categorySrc
    ].find((src)=>src && !failedSrcs.includes(src));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
        className: `listing-media ${resolvedSrc ? "has-photo" : "has-fallback"} ${className}`,
        style: {
            "--category-color": meta.color
        },
        children: [
            resolvedSrc ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: resolvedSrc,
                alt: `${displayName} — ${listing.category}`,
                loading: eager ? "eager" : "lazy",
                decoding: eager ? "sync" : "async",
                className: "listing-media-img",
                onError: ()=>setFailedSrcs((current)=>current.includes(resolvedSrc) ? current : [
                            ...current,
                            resolvedSrc
                        ])
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 133,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ListingThumbnailFallback, {
                category: listing.category
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 146,
                columnNumber: 9
            }, this),
            resolvedSrc && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "listing-media-scrim",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 148,
                columnNumber: 23
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
_s1(ListingThumbnail, "T5r7qgAA18DZqyKBPvpxxvrWdGY=");
_c2 = ListingThumbnail;
function getListingGallerySlides(listing) {
    const meta = getCategoryMeta(listing.category);
    const displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const photoSrc = listing.thumbnailUrl?.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listingPhoto"])(listing) || categoryThumbnails[listing.category] || "";
    const firstSlide = photoSrc ? {
        id: `${listing.id}-main`,
        kind: "photo",
        src: photoSrc,
        label: "Overview",
        title: displayName
    } : {
        id: `${listing.id}-main`,
        kind: "fallback",
        label: "Overview",
        title: displayName,
        subtitle: listing.offer,
        accent: meta.color
    };
    const slides = [
        firstSlide,
        {
            id: `${listing.id}-products`,
            kind: "showcase",
            label: "Catalogue",
            title: listing.products.slice(0, 2).join(" & "),
            subtitle: listing.offer,
            tags: listing.products.slice(0, 4),
            accent: meta.color,
            icon: "package"
        },
        {
            id: `${listing.id}-fulfillment`,
            kind: "showcase",
            label: "Order terms",
            title: listing.moq ? `Minimum order ${listing.moq}` : "Flexible order quantities",
            subtitle: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["availabilityLabels"][listing.availability]} · ${listing.deliveryAvailable ? "Delivery available" : "Pickup / in-person service"}`,
            tags: [
                listing.type,
                listing.response,
                listing.price
            ],
            accent: meta.color,
            icon: listing.deliveryAvailable ? "truck" : "sparkles"
        },
        {
            id: `${listing.id}-area`,
            kind: "showcase",
            label: "Service area",
            title: `${listing.locality}, ${listing.city}`,
            subtitle: `${listing.serviceArea} · Fictional demo listing (${listing.state})`,
            tags: [
                `~${listing.distanceKm} km from centre (sample)`,
                listing.category
            ],
            accent: meta.color,
            icon: "shield"
        }
    ];
    return slides;
}
function GallerySlideView({ slide, listing, compact = false }) {
    _s2();
    const meta = getCategoryMeta(listing.category);
    const [broken, setBroken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (slide.kind === "photo" && slide.src && !broken) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: slide.src,
            alt: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing)} — ${slide.label}`,
            className: "gallery-slide-img",
            loading: compact ? "lazy" : "eager",
            decoding: "async",
            onError: ()=>setBroken(true)
        }, void 0, false, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 239,
            columnNumber: 7
        }, this);
    }
    if (slide.kind === "fallback" || broken) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ListingThumbnailFallback, {
            category: listing.category,
            compact: compact,
            eyebrow: slide.label,
            title: compact ? undefined : slide.title
        }, void 0, false, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 251,
            columnNumber: 7
        }, this);
    }
    const object = slide.icon === "package" ? meta.icon : slide.icon === "shield" ? "mail" : "bag";
    const Icon = slide.icon === "truck" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"] : slide.icon === "sparkles" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"] : slide.icon === "shield" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `gallery-showcase ${compact ? "is-compact" : ""}`,
        style: {
            "--category-color": slide.accent ?? meta.color
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                className: "gallery-object",
                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["objectImage"])(object),
                alt: ""
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 274,
                columnNumber: 7
            }, this),
            !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gallery-showcase-inner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "gallery-showcase-badge",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                size: 18,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ListingMedia.tsx",
                                lineNumber: 278,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: slide.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/ListingMedia.tsx",
                                lineNumber: 279,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 277,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: slide.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this),
                    slide.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: slide.subtitle
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 282,
                        columnNumber: 30
                    }, this),
                    slide.tags && slide.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gallery-showcase-tags",
                        children: slide.tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: tag
                            }, tag, false, {
                                fileName: "[project]/src/components/ListingMedia.tsx",
                                lineNumber: 286,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 284,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 276,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 270,
        columnNumber: 5
    }, this);
}
_s2(GallerySlideView, "wVCH4vDNG5sG9XLLwmSRdZx6Srg=");
_c3 = GallerySlideView;
function VerifiedBadge() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "verified-badge",
        title: "Verified business",
        "aria-label": "Verified business",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$badge$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BadgeCheck$3e$__["BadgeCheck"], {
            size: 16,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 299,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 298,
        columnNumber: 5
    }, this);
}
_c4 = VerifiedBadge;
function ListingMetaLabels({ listing, includeState = false }) {
    const meta = getCategoryMeta(listing.category);
    const locationText = includeState ? `${listing.locality}, ${listing.city}, ${listing.state}` : `${listing.locality}, ${listing.city}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "listing-meta-labels",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "meta-chip meta-chip-category",
                style: {
                    "--category-color": meta.color
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "meta-chip-dot",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 321,
                        columnNumber: 9
                    }, this),
                    listing.category
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "meta-chip meta-chip-location",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                        size: 12,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 325,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: locationText
                    }, void 0, false, {
                        fileName: "[project]/src/components/ListingMedia.tsx",
                        lineNumber: 326,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 324,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 316,
        columnNumber: 5
    }, this);
}
_c5 = ListingMetaLabels;
function ListingHeading({ listing, onClick }) {
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const verified = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isVerifiedListing"])(listing);
    if (onClick) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "listing-name-row",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "listing-name",
                    type: "button",
                    onClick: onClick,
                    children: name
                }, void 0, false, {
                    fileName: "[project]/src/components/ListingMedia.tsx",
                    lineNumber: 338,
                    columnNumber: 9
                }, this),
                verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VerifiedBadge, {}, void 0, false, {
                    fileName: "[project]/src/components/ListingMedia.tsx",
                    lineNumber: 341,
                    columnNumber: 22
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ListingMedia.tsx",
            lineNumber: 337,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "listing-name-row",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: name
            }, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 347,
                columnNumber: 7
            }, this),
            verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VerifiedBadge, {}, void 0, false, {
                fileName: "[project]/src/components/ListingMedia.tsx",
                lineNumber: 348,
                columnNumber: 20
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ListingMedia.tsx",
        lineNumber: 346,
        columnNumber: 5
    }, this);
}
_c6 = ListingHeading;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "VendorLogo");
__turbopack_context__.k.register(_c1, "ListingThumbnailFallback");
__turbopack_context__.k.register(_c2, "ListingThumbnail");
__turbopack_context__.k.register(_c3, "GallerySlideView");
__turbopack_context__.k.register(_c4, "VerifiedBadge");
__turbopack_context__.k.register(_c5, "ListingMetaLabels");
__turbopack_context__.k.register(_c6, "ListingHeading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Navbar.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
;
;
const navLinks = [
    [
        "Discover",
        "#market"
    ],
    [
        "Categories",
        "#categories"
    ],
    [
        "Listings",
        "#listings"
    ],
    [
        "Featured",
        "#featured"
    ],
    [
        "About Marketplace",
        "#0"
    ],
    [
        "Vendors",
        "#1"
    ],
    [
        "Customers",
        "#2"
    ],
    [
        "ZONE Coins",
        "#3"
    ]
];
function Navbar({ savedCount, onSaved, onNavigateHome }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const extraLinks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [current, setCurrent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("#market");
    const progressBar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [overHero, setOverHero] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(!onNavigateHome);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            if (!open) return;
            extraLinks.current?.querySelector("a")?.focus({
                preventScroll: true
            });
            function closeOutside(event) {
                const target = event.target;
                if (!extraLinks.current?.contains(target) && !toggle.current?.contains(target)) setOpen(false);
            }
            const wide = matchMedia("(min-width: 1200px)");
            const close = {
                "Navbar.useEffect.close": ()=>setOpen(false)
            }["Navbar.useEffect.close"];
            wide.addEventListener("change", close);
            document.addEventListener("pointerdown", closeOutside);
            document.addEventListener("focusin", closeOutside);
            return ({
                "Navbar.useEffect": ()=>{
                    wide.removeEventListener("change", close);
                    document.removeEventListener("pointerdown", closeOutside);
                    document.removeEventListener("focusin", closeOutside);
                }
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            let frame = null;
            function updateScroll() {
                frame = null;
                const page = document.scrollingElement ?? document.documentElement;
                const maxScroll = page.scrollHeight - page.clientHeight;
                const progress = maxScroll > 0 ? Math.min(1, Math.max(0, page.scrollTop / maxScroll)) : 0;
                setScrolled(page.scrollTop > 8);
                setOverHero((document.getElementById("market")?.getBoundingClientRect().bottom ?? 0) >= 105);
                // Use document order, independent of the order of the navigation links.
                const line = Math.min(innerHeight * 0.35, 200);
                let closest = -Infinity;
                let hash = "";
                for (const [, href] of navLinks){
                    const top = document.getElementById(href.slice(1))?.getBoundingClientRect().top;
                    if (top !== undefined && top <= line && top > closest) {
                        closest = top;
                        hash = href;
                    }
                }
                setCurrent(hash);
                // Paint the continuous progress indicator without rendering the entire menu each frame.
                const bar = progressBar.current;
                if (bar) {
                    bar.style.setProperty("--progress", String(progress));
                    bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
                }
            }
            function scheduleUpdate() {
                if (frame === null) frame = window.requestAnimationFrame(updateScroll);
            }
            updateScroll();
            window.addEventListener("scroll", scheduleUpdate, {
                passive: true
            });
            window.addEventListener("resize", scheduleUpdate);
            const observer = new ResizeObserver(scheduleUpdate);
            observer.observe(document.documentElement);
            observer.observe(document.body);
            return ({
                "Navbar.useEffect": ()=>{
                    window.removeEventListener("scroll", scheduleUpdate);
                    window.removeEventListener("resize", scheduleUpdate);
                    observer.disconnect();
                    if (frame !== null) window.cancelAnimationFrame(frame);
                }
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    function handleNavClick(event, href) {
        setOpen(false);
        if (onNavigateHome) {
            event.preventDefault();
            onNavigateHome(href);
        }
    }
    function link([label, href]) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            "aria-current": current === href ? "location" : undefined,
            onClick: (event)=>handleNavClick(event, href),
            children: label
        }, href, false, {
            fileName: "[project]/src/components/Navbar.tsx",
            lineNumber: 112,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        "data-hero": overHero,
        className: scrolled ? "site-header is-scrolled" : "site-header",
        onKeyDown: (event)=>{
            if (open && event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
                toggle.current?.focus();
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scroll-progress",
                role: "progressbar",
                "aria-label": "Page scroll progress",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                ref: progressBar,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "scroll-progress-fill",
                    style: {
                        transform: "scaleX(var(--progress, 0))"
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "#market",
                "aria-label": "ZONE Marketplace home",
                onClick: (e)=>handleNavClick(e, "#market"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                    className: "word",
                    children: "IDZONE"
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                id: "main-navigation",
                "aria-label": "Main navigation",
                children: [
                    navLinks.slice(0, 3).map(link),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "secondary-links",
                        ref: extraLinks,
                        className: open ? "expanded" : "",
                        children: navLinks.slice(3).map(link)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "saved-nav",
                type: "button",
                onClick: ()=>{
                    onSaved();
                    setOpen(false);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Saved"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 161,
                        columnNumber: 32
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: savedCount
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: toggle,
                id: "menu",
                type: "button",
                "aria-label": "Toggle menu",
                "aria-expanded": open,
                "aria-controls": "secondary-links",
                onClick: ()=>setOpen((v)=>!v),
                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 173,
                    columnNumber: 17
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 173,
                    columnNumber: 25
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Navbar.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
_s(Navbar, "GKSQXZhc4nkl9z7TBnxNOejAEd0=");
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/RequirementFinder.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RequirementFinder,
    "initialRequirementState",
    ()=>initialRequirementState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/artwork.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/storage.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ListingMedia.tsx [client] (ecmascript)");
;
;
;
;
;
;
;
const initialRequirementState = {
    draft: {
        product: "",
        city: "",
        category: "",
        quantity: ""
    },
    submitted: null,
    filterByMoq: false
};
function RequirementFinder({ state, setState, onEnquire, onOpenBusiness, onViewAll }) {
    const { draft, submitted, filterByMoq } = state;
    const hasNumericQuantity = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseQuantityInput"])(submitted?.quantity ?? draft.quantity));
    const matches = submitted ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["matchRequirement"])(submitted, {
        filterByMoq
    }) : [];
    function update(patch) {
        setState({
            ...state,
            draft: {
                ...draft,
                ...patch
            },
            submitted: null
        });
    }
    function search() {
        const product = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["tidyQuery"])(draft.product);
        if (!product) return;
        const clean = {
            ...draft,
            product,
            quantity: draft.quantity.trim()
        };
        setState({
            ...state,
            draft: clean,
            submitted: clean
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "directory-section requirement-section",
        id: "requirements",
        "aria-labelledby": "requirement-heading",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "requirement-panel",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "requirement-intro",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
                            className: "requirement-icon",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$artwork$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["objectImage"])("mail"),
                                width: 132,
                                height: 120,
                                loading: "lazy",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "requirement-heading",
                            children: [
                                "Find the right",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                    className: "requirement-break"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                " business for your need"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Source supplies or find a local service. Enter what you need, check MOQ compatibility, and open a business page or prepare an enquiry directly."
                        }, void 0, false, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "requirement-demo",
                            children: "Demo matching only. No requirement is broadcast to vendors."
                        }, void 0, false, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RequirementFinder.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "requirement-workspace",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "requirement-form",
                        onSubmit: (event)=>{
                            event.preventDefault();
                            search();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "requirement-product",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "requirement-label",
                                        children: [
                                            "Product or service ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 81,
                                                columnNumber: 36
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: draft.product,
                                        onChange: (e)=>update({
                                                product: e.target.value
                                            }),
                                        maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUERY_LENGTH"],
                                        required: true,
                                        placeholder: "e.g. laptops, cotton fabric, plumbing"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Preferred city",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: draft.city,
                                        onChange: (e)=>update({
                                                city: e.target.value
                                            }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "All India"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 94,
                                                columnNumber: 17
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cities"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: c.name
                                                }, c.name, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 93,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Preferred category",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: draft.category,
                                        onChange: (e)=>update({
                                                category: e.target.value
                                            }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "All categories"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 103,
                                                columnNumber: 17
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: c.name
                                                }, c.name, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "requirement-quantity",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "requirement-label",
                                        children: [
                                            "Quantity / preferred date ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "optional",
                                                children: "(optional)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 111,
                                                columnNumber: 43
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: draft.quantity,
                                        onChange: (e)=>update({
                                                quantity: e.target.value
                                            }),
                                        maxLength: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$storage$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MAX_QUANTITY_LENGTH"],
                                        placeholder: "e.g. 10 units or next Monday"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, this),
                            hasNumericQuantity && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "requirement-moq-toggle",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: filterByMoq,
                                        onChange: (e)=>setState({
                                                ...state,
                                                filterByMoq: e.target.checked
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 122,
                                        columnNumber: 17
                                    }, this),
                                    "Only show businesses whose structured MOQ fits my quantity"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 121,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "requirement-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "primary-button",
                                        type: "submit",
                                        disabled: !draft.product.trim(),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                size: 17
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 132,
                                                columnNumber: 17
                                            }, this),
                                            " Find matching businesses ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                size: 17
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                lineNumber: 132,
                                                columnNumber: 63
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this),
                                    (draft.product || draft.city || draft.category || draft.quantity) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "text-button",
                                        type: "button",
                                        onClick: ()=>setState(initialRequirementState),
                                        children: "Clear requirement"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/RequirementFinder.tsx",
                                        lineNumber: 135,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/RequirementFinder.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/RequirementFinder.tsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this),
                submitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "requirement-results",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "requirement-result-heading",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            "aria-live": "polite",
                                            children: matches.length ? `${matches.length} matching ${matches.length === 1 ? "business" : "businesses"}` : "No matching businesses"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 151,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: matches.length ? `For “${submitted.product}” · ${submitted.city || "All India"} · Top rated first${filterByMoq && hasNumericQuantity ? " · MOQ compatible" : ""}` : "Try a shorter product keyword, uncheck the MOQ filter, or choose another city or category."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 156,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                    lineNumber: 150,
                                    columnNumber: 15
                                }, this),
                                matches.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "secondary-button",
                                    onClick: ()=>onViewAll(submitted),
                                    children: [
                                        "View all matches ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            size: 15
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 164,
                                            columnNumber: 36
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                    lineNumber: 163,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 149,
                            columnNumber: 13
                        }, this),
                        matches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "requirement-matches",
                            children: matches.slice(0, 3).map((listing)=>{
                                const fit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["evaluateQuantityFit"])(listing, submitted.quantity);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "requirement-match",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "requirement-match-top",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ListingMedia$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["VendorLogo"], {
                                                    listing: listing,
                                                    size: "sm"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "match-title-link",
                                                                onClick: ()=>onOpenBusiness(listing),
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/RequirementFinder.tsx",
                                                                lineNumber: 179,
                                                                columnNumber: 29
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                                            lineNumber: 178,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                    size: 13
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                                    lineNumber: 184,
                                                                    columnNumber: 29
                                                                }, this),
                                                                listing.locality,
                                                                ", ",
                                                                listing.city
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                                            lineNumber: 183,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 177,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 175,
                                            columnNumber: 23
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "requirement-match-info",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: listing.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                            size: 13,
                                                            fill: "currentColor"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                                            lineNumber: 192,
                                                            columnNumber: 27
                                                        }, this),
                                                        listing.rating.toFixed(1),
                                                        " sample"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 191,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `moq-fit-chip is-${fit.status}`,
                                                    children: fit.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 195,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 189,
                                            columnNumber: 23
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "requirement-match-offer",
                                            children: listing.offer
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 197,
                                            columnNumber: 23
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "requirement-match-bottom",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: listing.price
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "secondary-button",
                                                    onClick: ()=>onEnquire(listing, submitted),
                                                    children: [
                                                        "Prepare enquiry ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            size: 14
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                                            lineNumber: 201,
                                                            columnNumber: 43
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RequirementFinder.tsx",
                                            lineNumber: 198,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, listing.id, true, {
                                    fileName: "[project]/src/components/RequirementFinder.tsx",
                                    lineNumber: 174,
                                    columnNumber: 21
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/RequirementFinder.tsx",
                            lineNumber: 170,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RequirementFinder.tsx",
                    lineNumber: 148,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/RequirementFinder.tsx",
            lineNumber: 56,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/RequirementFinder.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_c = RequirementFinder;
var _c;
__turbopack_context__.k.register(_c, "RequirementFinder");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Scene3D.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Scene3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene0$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene0$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/scene0.png.mjs { IMAGE => "[project]/src/assets/scene0.png (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/scene1.png.mjs { IMAGE => "[project]/src/assets/scene1.png (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene2$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene2$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/scene2.png.mjs { IMAGE => "[project]/src/assets/scene2.png (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
const images = [
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene0$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene0$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$scene2$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$scene2$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"]
];
const names = [
    "Marketplace storefront",
    "Sample vendor identity card",
    "Customer shopping bag and parcel"
];
function Scene3D({ index, rotation, onReady, palette, paused }) {
    _s();
    const pose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["resting"]);
    const host = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scene = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const yaw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(rotation.angle), drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene3D.useEffect": ()=>{
            const el = host.current;
            if (paused) return;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["watchMotion"])(el, {
                "Scene3D.useEffect": (next)=>{
                    if (drag.current !== null) return;
                    pose.current = next;
                    if (scene.current) scene.current.draw(yaw.current, next);
                    else (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["paintDepth"])(el, next);
                }
            }["Scene3D.useEffect"]);
        }
    }["Scene3D.useEffect"], [
        paused
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene3D.useEffect": ()=>{
            yaw.current = rotation.angle;
            scene.current?.draw(yaw.current, pose.current);
        }
    }["Scene3D.useEffect"], [
        rotation
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene3D.useEffect": ()=>{
            const el = host.current;
            if (!el) return;
            let disposed = false;
            let current = null;
            const onLoss = {
                "Scene3D.useEffect.onLoss": (event)=>{
                    event.preventDefault();
                    // Stop rendering and expose the already-loaded PNG fallback.
                    current?.canvas.remove();
                    scene.current = null;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["paintDepth"])(el, pose.current);
                    onReady(false);
                }
            }["Scene3D.useEffect.onLoss"];
            async function mount() {
                let instance = null;
                try {
                    const { createScene } = await __turbopack_context__.A("[project]/src/components/createScene.ts [client] (ecmascript, async loader)");
                    if (disposed) return;
                    // The renderer requests WebGL 2 and throws if it is unavailable.
                    instance = createScene(index, palette.colour, palette.light);
                    if (disposed) {
                        instance.dispose();
                        return;
                    }
                    instance.draw(yaw.current, pose.current);
                    instance.canvas.setAttribute("aria-hidden", "true");
                    instance.canvas.addEventListener("webglcontextlost", onLoss);
                    el.append(instance.canvas);
                    current = instance;
                    scene.current = instance;
                    onReady(true);
                } catch  {
                    instance?.dispose();
                    // A browser with no WebGL support retains the equivalent static scene.
                    if (!disposed) onReady(false);
                }
            }
            const observer = new IntersectionObserver({
                "Scene3D.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        observer.disconnect();
                        void mount();
                    }
                }
            }["Scene3D.useEffect"], {
                rootMargin: "150px"
            });
            observer.observe(el);
            return ({
                "Scene3D.useEffect": ()=>{
                    disposed = true;
                    observer.disconnect();
                    if (current) {
                        current.canvas.removeEventListener("webglcontextlost", onLoss);
                        current.canvas.remove();
                        current.dispose();
                    }
                    scene.current = null;
                }
            })["Scene3D.useEffect"];
        }
    }["Scene3D.useEffect"], [
        index,
        onReady,
        palette
    ]);
    function draw() {
        scene.current?.draw(yaw.current, pose.current);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "object",
        ref: host,
        tabIndex: 0,
        role: "group",
        "aria-label": names[index] + ". Drag or use arrow keys to rotate when 3D is available.",
        onPointerDown: (e)=>{
            if (!scene.current) return;
            drag.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
        },
        onPointerMove: (e)=>{
            if (drag.current === null || !scene.current) return;
            yaw.current += (e.clientX - drag.current) * 5 / e.currentTarget.clientWidth;
            drag.current = e.clientX;
            draw();
        },
        onLostPointerCapture: ()=>{
            drag.current = null;
        },
        onKeyDown: (e)=>{
            if (scene.current && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
                e.preventDefault();
                yaw.current += e.key === "ArrowLeft" ? -0.3 : 0.3;
                draw();
            }
        },
        onDoubleClick: ()=>{
            yaw.current = 0;
            draw();
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: images[index].src,
            loading: "lazy",
            alt: ""
        }, void 0, false, {
            fileName: "[project]/src/components/Scene3D.tsx",
            lineNumber: 143,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Scene3D.tsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
_s(Scene3D, "JGeBzgAAuA3QHcC6faxI0+Fha6s=");
_c = Scene3D;
var _c;
__turbopack_context__.k.register(_c, "Scene3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/SectorStage.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SectorStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.mjs [client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$horizontal$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/move-horizontal.mjs [client] (ecmascript) <export default as MoveHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sectors.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function poster(index) {
    const sector = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"][index];
    return (matchMedia("(max-width: 600px)").matches && sector.small ? sector.small : sector.layers[0][0]).src;
}
function SectorStage({ scene, onScene, children, city }) {
    _s();
    const stage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const art = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [angle, setAngle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [spin, setSpin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [previous, setPrevious] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "SectorStage.useState": ()=>new Set([
                scene
            ])
    }["SectorStage.useState"]);
    const playTurn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "SectorStage.useCallback[playTurn]": (video)=>{
            if (!video) return;
            let cancelled = false;
            void video.play().catch({
                "SectorStage.useCallback[playTurn]": ()=>{
                    if (!cancelled && video.isConnected) {
                        setSpin("idle");
                        setFailed(true);
                    }
                }
            }["SectorStage.useCallback[playTurn]"]);
            return ({
                "SectorStage.useCallback[playTurn]": ()=>{
                    cancelled = true;
                    video.pause();
                }
            })["SectorStage.useCallback[playTurn]"];
        }
    }["SectorStage.useCallback[playTurn]"], []);
    const requested = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(scene);
    const pending = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const turn = (n)=>setAngle(Math.min(15, Math.max(-10, Math.round(n))));
    const moving = previous !== null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectorStage.useEffect": ()=>{
            const root = stage.current;
            const artwork = art.current;
            const copy = root.querySelector(".copy");
            const resize = new ResizeObserver({
                "SectorStage.useEffect": ()=>{
                    root.style.setProperty("--content-size", copy.offsetHeight + "px");
                }
            }["SectorStage.useEffect"]);
            resize.observe(copy);
            const stop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["watchMotion"])(artwork, {
                "SectorStage.useEffect.stop": (pose)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["paintDepth"])(artwork, pose)
            }["SectorStage.useEffect.stop"], true);
            // Scroll never selects a scene or seeks a video. Stop work when the hero leaves view.
            const visibility = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                onToggle ({ isActive }) {
                    root.toggleAttribute("data-offscreen", !isActive);
                    if (!isActive) setSpin("idle");
                }
            });
            root.dataset.ready = "true";
            return ({
                "SectorStage.useEffect": ()=>{
                    pending.current = null;
                    visibility.kill();
                    stop();
                    resize.disconnect();
                }
            })["SectorStage.useEffect"];
        }
    }["SectorStage.useEffect"], []);
    // Animate only the two selected worlds, even when jumping from first to last.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "SectorStage.useLayoutEffect": ()=>{
            if (previous === null) return;
            const worlds = art.current.querySelectorAll(".world");
            const incoming = worlds[scene];
            const outgoing = worlds[previous];
            const direction = (scene - previous + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length / 2 ? 1 : -1;
            const reduced = matchMedia("(prefers-reduced-motion: reduce)");
            const finish = {
                "SectorStage.useLayoutEffect.finish": ()=>setPrevious(null)
            }["SectorStage.useLayoutEffect.finish"];
            const transition = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].timeline({
                defaults: {
                    duration: 0.46,
                    ease: "power2.inOut"
                },
                onComplete: finish
            });
            transition.fromTo(incoming, {
                zIndex: 1,
                "--offset": direction,
                "--distance": 1,
                clipPath: `circle(0% at ${direction === 1 ? 100 : 0}% 50%)`
            }, {
                "--offset": 0,
                "--distance": 0,
                clipPath: `circle(120% at ${direction === 1 ? 100 : 0}% 50%)`
            }).to(outgoing, {
                "--offset": -direction,
                "--distance": 1
            }, 0);
            reduced.addEventListener("change", finish);
            return ({
                "SectorStage.useLayoutEffect": ()=>{
                    reduced.removeEventListener("change", finish);
                    transition.revert();
                }
            })["SectorStage.useLayoutEffect"];
        }
    }["SectorStage.useLayoutEffect"], [
        previous,
        scene
    ]);
    async function show(index) {
        pending.current = null;
        requested.current = index;
        setFailed(false);
        if (index === scene) return;
        const photo = new Image();
        pending.current = photo;
        photo.src = poster(index);
        try {
            await photo.decode();
        } catch  {
            if (pending.current === photo) {
                pending.current = null;
                requested.current = scene;
                setFailed(true);
            }
            return;
        }
        if (pending.current !== photo) return;
        pending.current = null;
        setSpin("idle");
        setAngle(0);
        drag.current = null;
        setLoaded((current)=>current.has(index) ? current : new Set(current).add(index));
        setPrevious(matchMedia("(prefers-reduced-motion: reduce)").matches ? null : scene);
        onScene(index);
    }
    function step(by) {
        show((requested.current + by + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "sector",
        "aria-label": "Featured categories",
        "aria-roledescription": "carousel",
        ref: stage,
        "data-moving": moving,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "window-art",
                ref: art,
                style: {
                    "--angle": angle + "deg"
                },
                onPointerDown: (e)=>{
                    if (!e.isPrimary || e.button !== 0) return;
                    drag.current = {
                        x: e.clientX,
                        y: e.clientY,
                        id: e.pointerId,
                        angle
                    };
                    e.currentTarget.setPointerCapture(e.pointerId);
                },
                onPointerMove: (e)=>{
                    const origin = drag.current;
                    if (!origin || e.pointerId !== origin.id || moving || e.pointerType === "touch") return;
                    turn(origin.angle + (e.clientX - origin.x) * 58 / (handle.current?.clientWidth || 320));
                },
                onPointerUp: (e)=>{
                    const origin = drag.current;
                    if (!origin || origin.id !== e.pointerId) return;
                    const dx = e.clientX - origin.x;
                    if (e.pointerType === "touch" && Math.abs(dx) > Math.max(48, 1.7 * Math.abs(e.clientY - origin.y))) {
                        step(dx < 0 ? 1 : -1);
                    }
                    drag.current = null;
                },
                onLostPointerCapture: ()=>{
                    drag.current = null;
                },
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].map((world, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "world",
                            hidden: i !== scene && i !== previous,
                            "aria-hidden": "true",
                            style: {
                                background: `radial-gradient(85% 90% at 57% 50%, ${world.gradient.join(", ")} 92%)`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "giant-word",
                                    style: {
                                        fontSize: `min(${[
                                            20.2,
                                            18.8,
                                            28,
                                            23.6,
                                            41
                                        ][i]}vw, 48svh)`
                                    },
                                    children: world.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SectorStage.tsx",
                                    lineNumber: 207,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "world-space",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "world-shadow"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SectorStage.tsx",
                                            lineNumber: 214,
                                            columnNumber: 15
                                        }, this),
                                        world.layers.map(([src, x, y, size, depth, blur = 0, rotation = 0], k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `subject subject-${k}`,
                                                style: {
                                                    "--x": x,
                                                    "--y": y,
                                                    "--size": size,
                                                    "--depth": depth,
                                                    "--blur": blur + "px",
                                                    "--rotation": rotation + "deg"
                                                },
                                                children: [
                                                    k === 0 && i === scene && spin !== "idle" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                                        muted: true,
                                                        playsInline: true,
                                                        src: `/turns/${world.word.toLowerCase()}.webm`,
                                                        hidden: spin !== "playing",
                                                        ref: playTurn,
                                                        onPlaying: ()=>setSpin("playing"),
                                                        onEnded: ()=>setSpin("idle"),
                                                        onError: ()=>{
                                                            setSpin("idle");
                                                            setFailed(true);
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/SectorStage.tsx",
                                                        lineNumber: 231,
                                                        columnNumber: 21
                                                    }, this),
                                                    loaded.has(i) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("picture", {
                                                        children: [
                                                            !k && world.small && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                                                                media: "(max-width: 600px)",
                                                                srcSet: world.small.src
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/SectorStage.tsx",
                                                                lineNumber: 248,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: src.src,
                                                                alt: k ? "" : world.description,
                                                                fetchPriority: k ? "auto" : "high",
                                                                draggable: "false",
                                                                onError: ()=>{
                                                                    if (!k && i === scene) setFailed(true);
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/SectorStage.tsx",
                                                                lineNumber: 250,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/SectorStage.tsx",
                                                        lineNumber: 246,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, k, true, {
                                                fileName: "[project]/src/components/SectorStage.tsx",
                                                lineNumber: 216,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SectorStage.tsx",
                                    lineNumber: 213,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, world.word, true, {
                            fileName: "[project]/src/components/SectorStage.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: handle,
                        tabIndex: 0,
                        role: "slider",
                        className: "window-handle",
                        "aria-label": "Turn featured products",
                        "aria-description": __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"][scene].description + " Drag or use arrow keys to turn. Home resets the view.",
                        "aria-valuemin": -10,
                        "aria-valuemax": 15,
                        "aria-valuenow": angle,
                        "aria-valuetext": angle + " degrees",
                        onKeyDown: (e)=>{
                            if (e.key === "ArrowRight" || e.key === "ArrowUp") turn(angle + 5);
                            else if (e.key === "ArrowLeft" || e.key === "ArrowDown") turn(angle - 5);
                            else if (e.key === "Home" || e.key === "0") turn(0);
                            else if (e.key === "End") turn(15);
                            else return;
                            e.preventDefault();
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 266,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "picker",
                role: "group",
                "aria-label": "Preview a category",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].map((world, i)=>{
                    const count = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["listings"].filter((l)=>l.category === world.category && (!city || l.city === city)).length;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-current": i === scene,
                        "aria-label": `${world.name}, ${count} listings`,
                        onClick: ()=>show(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: world.thumb.src,
                                alt: "",
                                width: "52",
                                height: "52"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 303,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    world.name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            count,
                                            " listings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SectorStage.tsx",
                                        lineNumber: 306,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 304,
                                columnNumber: 15
                            }, this)
                        ]
                    }, world.word, true, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 296,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 290,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "window-arrows",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Previous",
                        onClick: ()=>step(-1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {}, void 0, false, {
                            fileName: "[project]/src/components/SectorStage.tsx",
                            lineNumber: 314,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 313,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "window-word",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"][scene].word
                            }, void 0, false, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "window-index",
                                children: [
                                    "0",
                                    scene + 1,
                                    " / 0",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sectors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sectors"].length
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 318,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 316,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Next",
                        onClick: ()=>step(1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {}, void 0, false, {
                            fileName: "[project]/src/components/SectorStage.tsx",
                            lineNumber: 323,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 322,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "#categories",
                className: "scroll-hint",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 327,
                        columnNumber: 9
                    }, this),
                    " Scroll to categories"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "window-tools",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "window-spin",
                        type: "button",
                        "aria-label": spin === "idle" ? "Play 360° view" : "Stop 360° view",
                        onClick: ()=>{
                            setFailed(false);
                            setAngle(0);
                            setSpin(spin === "idle" ? "loading" : "idle");
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                size: 16,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 340,
                                columnNumber: 11
                            }, this),
                            spin === "idle" ? "360°" : "Stop"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 330,
                        columnNumber: 9
                    }, this),
                    angle === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "window-hint",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$horizontal$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveHorizontal$3e$__["MoveHorizontal"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 345,
                                columnNumber: 13
                            }, this),
                            "Drag to turn"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 344,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "window-hint",
                        type: "button",
                        "aria-label": "Reset view",
                        onClick: ()=>{
                            turn(0);
                            handle.current?.focus({
                                preventScroll: true
                            });
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/SectorStage.tsx",
                                lineNumber: 358,
                                columnNumber: 13
                            }, this),
                            "Reset"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SectorStage.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 329,
                columnNumber: 7
            }, this),
            failed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "window-error",
                role: "alert",
                children: "Preview unavailable. Try again."
            }, void 0, false, {
                fileName: "[project]/src/components/SectorStage.tsx",
                lineNumber: 364,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SectorStage.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
_s(SectorStage, "CF9DwFCTdWTvvhyIViJG81iJxzY=");
_c = SectorStage;
var _c;
__turbopack_context__.k.register(_c, "SectorStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/StorySection.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StorySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$badge$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BadgeCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/badge-check.mjs [client] (ecmascript) <export default as BadgeCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.mjs [client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$combined$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartNoAxesCombined$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-no-axes-combined.mjs [client] (ecmascript) <export default as ChartNoAxesCombined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.mjs [client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/store.mjs [client] (ecmascript) <export default as Store>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$messages$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessagesSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/messages-square.mjs [client] (ecmascript) <export default as MessagesSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$filter$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListFilter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-filter.mjs [client] (ecmascript) <export default as ListFilter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/handshake.mjs [client] (ecmascript) <export default as Handshake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Scene3D$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Scene3D.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const icons = {
    "badge-check": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$badge$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BadgeCheck$3e$__["BadgeCheck"],
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"],
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"],
    "chart-no-axes-combined": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$combined$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartNoAxesCombined$3e$__["ChartNoAxesCombined"],
    "shield-check": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"],
    users: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    eye: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"],
    settings: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
    store: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__["Store"],
    "messages-square": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$messages$2d$square$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessagesSquare$3e$__["MessagesSquare"],
    "list-filter": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$filter$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListFilter$3e$__["ListFilter"],
    handshake: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__["Handshake"]
};
const paths = [
    [
        "M62 66 Q133 -5 250 150",
        "M438 66 Q367 -5 250 150",
        "M62 234 Q133 305 250 150",
        "M438 234 Q367 305 250 150"
    ],
    [
        "M62 66H140V120H250",
        "M438 66H360V120H250",
        "M62 234H140V180H250",
        "M438 234H360V180H250"
    ],
    [
        "M62 66 C150 66 92 217 250 150",
        "M438 66 C350 66 408 217 250 150",
        "M62 234 C150 234 92 83 250 150",
        "M438 234 C350 234 408 83 250 150"
    ]
];
function FeatureIcon({ feature }) {
    const Icon = icons[feature.icon] ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$badge$2d$check$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BadgeCheck$3e$__["BadgeCheck"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/components/StorySection.tsx",
        lineNumber: 57,
        columnNumber: 10
    }, this);
}
_c = FeatureIcon;
function tilt(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || e.pointerType === "touch") return;
    const el = e.currentTarget, rect = el.getBoundingClientRect();
    el.style.transform = "perspective(600px) rotateY(" + ((e.clientX - rect.left) / rect.width - 0.5) * 10 + "deg) rotateX(" + (0.5 - (e.clientY - rect.top) / rect.height) * 10 + "deg)";
}
function StorySection({ story, palette }) {
    _s();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "StorySection.useState": ()=>matchMedia("(prefers-reduced-motion: reduce)").matches
    }["StorySection.useState"]);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [rotation, setRotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        angle: 0
    });
    const section = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null), visual = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const active = hovered >= 0 ? hovered : selected;
    const { index, features } = story;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StorySection.useEffect": ()=>{
            const el = visual.current;
            if (!el) return;
            const obs = new IntersectionObserver({
                "StorySection.useEffect": ([entry])=>setVisible(entry.isIntersecting)
            }["StorySection.useEffect"]);
            obs.observe(el);
            return ({
                "StorySection.useEffect": ()=>obs.disconnect()
            })["StorySection.useEffect"];
        }
    }["StorySection.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StorySection.useEffect": ()=>{
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const el = section.current;
            if (!el) return;
            const obs = new IntersectionObserver({
                "StorySection.useEffect": (entries)=>{
                    for (const { target, isIntersecting } of entries){
                        if (!isIntersecting) continue;
                        target.animate([
                            {
                                opacity: 0,
                                transform: "translateY(22px)"
                            },
                            {
                                opacity: 1,
                                transform: "none"
                            }
                        ], {
                            duration: 580,
                            easing: "ease-out"
                        });
                        obs.unobserve(target);
                    }
                }
            }["StorySection.useEffect"]);
            el.querySelectorAll(".intro,.features").forEach({
                "StorySection.useEffect": (item)=>obs.observe(item)
            }["StorySection.useEffect"]);
            return ({
                "StorySection.useEffect": ()=>obs.disconnect()
            })["StorySection.useEffect"];
        }
    }["StorySection.useEffect"], []);
    function select(i) {
        const next = selected === i ? -1 : i;
        setSelected(next);
        setRotation({
            angle: next === -1 ? 0 : [
                -0.34,
                0.26,
                -0.19,
                0.43
            ][i]
        });
        const card = cards.current[i];
        if (next >= 0 && card && card.getBoundingClientRect().bottom > innerHeight) card.scrollIntoView({
            block: "center"
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "story",
        id: String(index),
        ref: section,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: story.tag
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: story.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: story.description
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StorySection.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: visual,
                        className: "visual visual" + index + (paused ? " still" : "") + (!visible ? " offscreen" : ""),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stage",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "wires",
                                        viewBox: "0 0 500 300",
                                        "aria-hidden": "true",
                                        children: paths[index].map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                className: i === active ? "lit" : "",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: d
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/StorySection.tsx",
                                                        lineNumber: 136,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        className: "signal",
                                                        pathLength: 100,
                                                        d: d
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/StorySection.tsx",
                                                        lineNumber: 137,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, d, true, {
                                                fileName: "[project]/src/components/StorySection.tsx",
                                                lineNumber: 135,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/StorySection.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Scene3D$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                        paused: paused,
                                        palette: palette,
                                        index: index,
                                        rotation: rotation,
                                        onReady: setReady
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/StorySection.tsx",
                                        lineNumber: 141,
                                        columnNumber: 13
                                    }, this),
                                    features.map((feature, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "port" + (i === active ? " lit" : ""),
                                            "aria-label": feature.title,
                                            "aria-pressed": i === selected,
                                            "aria-controls": "feature-" + index + "-" + i,
                                            onClick: ()=>select(i),
                                            onPointerEnter: ()=>setHovered(i),
                                            onPointerLeave: ()=>setHovered(-1),
                                            onFocus: ()=>setHovered(i),
                                            onBlur: ()=>setHovered(-1),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FeatureIcon, {
                                                feature: feature
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/StorySection.tsx",
                                                lineNumber: 162,
                                                columnNumber: 17
                                            }, this)
                                        }, feature.title, false, {
                                            fileName: "[project]/src/components/StorySection.tsx",
                                            lineNumber: 149,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "legend",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "freeze",
                                        "aria-label": (paused ? "Play" : "Pause") + " network animation",
                                        onClick: ()=>setPaused((v)=>!v),
                                        children: paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                            size: 16,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/StorySection.tsx",
                                            lineNumber: 173,
                                            columnNumber: 25
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                            size: 16,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/StorySection.tsx",
                                            lineNumber: 173,
                                            columnNumber: 65
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/StorySection.tsx",
                                        lineNumber: 167,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: selected >= 0 ? features[selected].title : ready ? "Drag to rotate" : "Select a feature"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/StorySection.tsx",
                                        lineNumber: 175,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "reset",
                                        "aria-label": "Reset rotation",
                                        onClick: ()=>setRotation({
                                                angle: 0
                                            }),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            size: 18,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/StorySection.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/StorySection.tsx",
                                        lineNumber: 178,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StorySection.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StorySection.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "features",
                children: features.map((feature, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: (el)=>{
                            cards.current[i] = el;
                        },
                        id: "feature-" + index + "-" + i,
                        className: "feature" + (i === active ? " lit" : ""),
                        onPointerEnter: ()=>setHovered(i),
                        onPointerMove: tilt,
                        onPointerLeave: (e)=>{
                            setHovered(-1);
                            e.currentTarget.style.transform = "";
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FeatureIcon, {
                                feature: feature
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: feature.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 206,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: feature.description
                            }, void 0, false, {
                                fileName: "[project]/src/components/StorySection.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this)
                        ]
                    }, feature.title, true, {
                        fileName: "[project]/src/components/StorySection.tsx",
                        lineNumber: 191,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/StorySection.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/StorySection.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
_s(StorySection, "GJbhj+LHvpeGv6NrLX1Zpkewbxs=");
_c1 = StorySection;
var _c, _c1;
__turbopack_context__.k.register(_c, "FeatureIcon");
__turbopack_context__.k.register(_c1, "StorySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ZoneCoins.tsx [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ZoneCoins
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageMotion.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/zonecoin.webp.mjs { IMAGE => "[project]/src/assets/zonecoin.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
;
var _s = __turbopack_context__.k.signature();
;
;
;
function ZoneCoins() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ZoneCoins.useEffect": ()=>{
            const el = dialog.current;
            if (!el) return;
            if (open && !el.open) el.showModal();
            else if (!open && el.open) el.close();
        }
    }["ZoneCoins.useEffect"], [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "story rewards",
                id: "3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "intro",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: "Coming Soon"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ZoneCoins.tsx",
                                    lineNumber: 19,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "ZONE Coins"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ZoneCoins.tsx",
                                    lineNumber: 20,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Earn and redeem rewards across the entire ZONE ecosystem.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/ZoneCoins.tsx",
                                            lineNumber: 23,
                                            columnNumber: 15
                                        }, this),
                                        "Unlock premium features, loyalty benefits, and exclusive access — powered by ZONE Coins."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ZoneCoins.tsx",
                                    lineNumber: 21,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ZoneCoins.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            ref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageMotion$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["depthRef"],
                            className: "coin",
                            type: "button",
                            "aria-haspopup": "dialog",
                            "aria-label": "Enlarge ZONE Coin",
                            onClick: ()=>setOpen(true),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    width: 960,
                                    height: 1441,
                                    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
                                    loading: "lazy",
                                    alt: "Silver ZONE Coin in its IDZONE presentation case"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ZoneCoins.tsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "View closer ⤢"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ZoneCoins.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ZoneCoins.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ZoneCoins.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ZoneCoins.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialog,
                id: "coinView",
                "aria-label": "ZONE Coin close-up",
                onClose: ()=>setOpen(false),
                onClick: ()=>setOpen(false),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Close preview",
                        autoFocus: true,
                        children: "✕"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ZoneCoins.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        loading: "lazy",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$zonecoin$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
                        alt: "ZONE Coin in its IDZONE presentation case"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ZoneCoins.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ZoneCoins.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ZoneCoins.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(ZoneCoins, "2TljjEQJ7vRHxkY2FQCx0XJAp68=");
_c = ZoneCoins;
var _c;
__turbopack_context__.k.register(_c, "ZoneCoins");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/pageMotion.ts [client] (ecmascript)",((__turbopack_context__) => {


// Coordinates are normalized to [-1, 1]. A section enters at -1, passes
// through zero at the viewport centre, and leaves at +1. The hero starts at 0.
__turbopack_context__.s([
    "depthRef",
    ()=>depthRef,
    "paintDepth",
    ()=>paintDepth,
    "resting",
    ()=>resting,
    "watchMotion",
    ()=>watchMotion
]);
const resting = {
    x: 0,
    y: 0,
    travel: 0
};
const layers = new Map();
const visible = new Set();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let pointer;
let raf = 0, last = 0;
const viewport = new IntersectionObserver((entries)=>{
    for (const entry of entries){
        if (!layers.has(entry.target)) continue;
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
    }
    schedule();
});
function schedule() {
    if (!raf && visible.size && !document.hidden && !reduced.matches) raf = requestAnimationFrame(render);
}
function clamp(n) {
    return Math.max(-1, Math.min(1, n));
}
// Blend a common camera movement with a stronger response near each product.
// Read the stationary parent, never the transformed artwork inside it.
function target(el, hero) {
    if (hero) {
        // Keep cursor tilt relative to the viewport as the user scrolls past.
        return pointer ? {
            x: clamp(2 * pointer.x / innerWidth - 1),
            y: clamp(2 * pointer.y / innerHeight - 1),
            travel: 0
        } : resting;
    }
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const travel = clamp((innerHeight - 2 * cy) / (innerHeight + rect.height));
    if (!pointer) return {
        x: 0,
        y: 0,
        travel
    };
    const dx = (pointer.x - cx) / Math.max(85, rect.width * 0.5);
    const dy = (pointer.y - cy) / Math.max(85, rect.height * 0.5);
    const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 2);
    return {
        x: clamp((2 * pointer.x / innerWidth - 1) * (1 - influence * 0.7) + dx * influence),
        y: clamp((2 * pointer.y / innerHeight - 1) * (1 - influence * 0.7) + dy * influence),
        travel
    };
}
function render(now) {
    raf = 0;
    if (document.hidden || reduced.matches) return;
    const dt = last ? now - last : 16;
    last = now;
    const follow = 1 - Math.exp(-dt / 95);
    const scroll = 1 - Math.exp(-dt / 52);
    let settling = false;
    function ease(a, b, amount) {
        if (Math.abs(a - b) < 0.002) return b;
        settling = true;
        return a + (b - a) * amount;
    }
    const changed = [];
    for (const el of visible){
        const layer = layers.get(el);
        const from = layer.current;
        const to = target(el, layer.hero);
        if (from.x === to.x && from.y === to.y && from.travel === to.travel) continue;
        layer.current = {
            x: ease(from.x, to.x, follow),
            y: ease(from.y, to.y, follow),
            travel: ease(from.travel, to.travel, scroll)
        };
        changed.push(layer);
    }
    // Complete all layout reads before writing styles or issuing WebGL draws.
    for (const layer of changed)layer.paint(layer.current);
    if (settling) schedule();
    else last = 0;
}
function move(e) {
    if (!e.isPrimary || e.pointerType === "touch" || e.buttons) return;
    pointer = {
        x: e.clientX,
        y: e.clientY
    };
    schedule();
}
function leave() {
    pointer = undefined;
    schedule();
}
function reset() {
    cancelAnimationFrame(raf);
    raf = last = 0;
    // A preference change can be delivered after the first new pointer event.
    // Keep that location when resuming, but drop it when the tab goes away.
    if (document.hidden || !layers.size) pointer = undefined;
    if (reduced.matches) {
        for (const layer of layers.values()){
            layer.current = resting;
            layer.paint(resting);
        }
    } else schedule();
}
function watchMotion(el, paint, hero = false) {
    if (!layers.size) {
        window.addEventListener("pointermove", move, {
            passive: true
        });
        window.addEventListener("blur", leave);
        document.documentElement.addEventListener("pointerleave", leave);
        document.addEventListener("scroll", schedule, {
            capture: true,
            passive: true
        });
        window.addEventListener("resize", schedule);
        reduced.addEventListener("change", reset);
        document.addEventListener("visibilitychange", reset);
    }
    layers.set(el, {
        paint,
        hero,
        current: resting
    });
    viewport.observe(el);
    return ()=>{
        viewport.unobserve(el);
        layers.delete(el);
        visible.delete(el);
        if (layers.size) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("blur", leave);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.removeEventListener("scroll", schedule, true);
        window.removeEventListener("resize", schedule);
        reduced.removeEventListener("change", reset);
        document.removeEventListener("visibilitychange", reset);
        reset();
    };
}
function paintDepth(el, pose) {
    el.style.setProperty("--look-x", pose.x.toFixed(4));
    el.style.setProperty("--look-y", pose.y.toFixed(4));
    el.style.setProperty("--travel", pose.travel.toFixed(4));
}
function depthRef(el) {
    if (el) return watchMotion(el, (pose)=>paintDepth(el, pose));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/artwork.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "listingPhoto",
    ()=>listingPhoto,
    "objectImage",
    ()=>objectImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/marketplace.ts [client] (ecmascript)");
;
function objectImage(key) {
    return `/objects/${key}.webp`;
}
// Each branch uses the same visual in search, featured and gallery views.
// The sample directory repeats the same trading names across six cities.
const subjects = {
    "Paperbeam Prints": "prints",
    "Gatherplate Catering": "catering",
    "Neatspace Care": "cleaning",
    "Harvestlane Traders": "pulses",
    "Glowleaf Beauty": "makeup",
    "Skillnest Academy": "training",
    "Threadbay Apparel": "shirts",
    "Torquecrest Auto": "garage",
    "Gearbridge Tools": "tools",
    "Forgeline Industries": "pumps",
    "Petal & Parcel": "flowers",
    "Circuitbay Systems": "network"
};
const branches = {
    "Fixhaven Services": {
        Coimbatore: "cooling",
        Hyderabad: "electrical",
        Mumbai: "cooling",
        Chennai: "electrical"
    },
    "Stonegrid Materials": {
        Hyderabad: "samples",
        Chennai: "samples",
        Delhi: "samples"
    },
    "Saffronlane Kitchen": {
        Coimbatore: "thali",
        Chennai: "idli",
        Bengaluru: "biryani",
        Hyderabad: "biryani"
    }
};
function listingPhoto(listing) {
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getBusinessDisplayName"])(listing);
    const key = branches[name]?.[listing.city] ?? subjects[name] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$marketplace$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["directoryCategories"].find((item)=>item.name === listing.category)?.icon;
    return `/editorial/${key}.webp`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/categories.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "categories",
    ()=>categories,
    "categoryNames",
    ()=>categoryNames,
    "popularCategories",
    ()=>popularCategories,
    "searchCategories",
    ()=>searchCategories,
    "searchHints",
    ()=>searchHints
]);
const categories = {
    Groceries: "Fresh vegetables, fruit and pantry staples",
    Electronics: "Phones, laptops and accessories",
    Gifts: "Flowers, gift baskets and personalized cards",
    Salons: "Haircuts, styling and beauty services",
    Hotels: "Rooms, inns and short stays"
};
const categoryNames = Object.keys(categories);
const popularCategories = [
    "Groceries",
    "Electronics",
    "Gifts",
    "Salons"
];
const searchHints = [
    "Saloon palace...",
    "Grocery store...",
    "Shop gifts to your loved one...",
    "An inn to stay...",
    "Electronics near me..."
];
function searchCategories(query) {
    const normalized = query.trim().toLowerCase().replace(/grocery$/, "groceri").replace(/^saloon/, "salon");
    return categoryNames.filter((name)=>(name + " " + categories[name]).toLowerCase().includes(normalized));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/marketplace.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MAX_COMPARE",
    ()=>MAX_COMPARE,
    "MAX_QUERY_LENGTH",
    ()=>MAX_QUERY_LENGTH,
    "availabilityLabels",
    ()=>availabilityLabels,
    "businessTypes",
    ()=>businessTypes,
    "cities",
    ()=>cities,
    "computeRecommendationScore",
    ()=>computeRecommendationScore,
    "directoryCategories",
    ()=>directoryCategories,
    "evaluateQuantityFit",
    ()=>evaluateQuantityFit,
    "featuredTabs",
    ()=>featuredTabs,
    "filterListings",
    ()=>filterListings,
    "formatBusinessHours",
    ()=>formatBusinessHours,
    "getBusinessDisplayName",
    ()=>getBusinessDisplayName,
    "getFeaturedListings",
    ()=>getFeaturedListings,
    "getIndiaTime",
    ()=>getIndiaTime,
    "getListingById",
    ()=>getListingById,
    "getRelatedListings",
    ()=>getRelatedListings,
    "getSearchSuggestions",
    ()=>getSearchSuggestions,
    "getVendorInitials",
    ()=>getVendorInitials,
    "groupBranches",
    ()=>groupBranches,
    "initialFilters",
    ()=>initialFilters,
    "isOpenAt",
    ()=>isOpenAt,
    "isOpenNow",
    ()=>isOpenNow,
    "isVerifiedListing",
    ()=>isVerifiedListing,
    "listings",
    ()=>listings,
    "matchRequirement",
    ()=>matchRequirement,
    "parsePriceParts",
    ()=>parsePriceParts,
    "parseQuantityInput",
    ()=>parseQuantityInput,
    "popularSearches",
    ()=>popularSearches,
    "tidyQuery",
    ()=>tidyQuery,
    "toggleComparison",
    ()=>toggleComparison
]);
const directoryCategories = [
    {
        name: "Groceries",
        description: "Fresh produce, staples & household essentials",
        icon: "groceries",
        color: "#53d9b1",
        aliases: [
            "grocery",
            "grocers"
        ]
    },
    {
        name: "Electronics",
        description: "Mobiles, computers & accessories",
        icon: "electronics",
        color: "#8cb5ff",
        aliases: [
            "electronic",
            "gadgets",
            "tech"
        ]
    },
    {
        name: "Gifts",
        description: "Flowers, hampers & personalised gifts",
        icon: "gifts",
        color: "#f6a5d6",
        aliases: [
            "gift",
            "gifting"
        ]
    },
    {
        name: "Salons",
        description: "Beauty, hair care & grooming",
        icon: "salons",
        color: "#c4a3ff",
        aliases: [
            "salon",
            "saloon",
            "beauty"
        ]
    },
    {
        name: "Hotels",
        description: "Hotels, stays & accommodation",
        icon: "hotels",
        color: "#f6c27b",
        aliases: [
            "hotel",
            "accommodation",
            "lodging"
        ]
    },
    {
        name: "Restaurants",
        description: "Dining, cafés & catering",
        icon: "restaurants",
        color: "#ff9483",
        aliases: [
            "restaurant",
            "dining",
            "food"
        ]
    },
    {
        name: "Healthcare",
        description: "Clinics, diagnostics & wellness",
        icon: "healthcare",
        color: "#76d7e7",
        aliases: [
            "health",
            "medical"
        ]
    },
    {
        name: "Home Services",
        description: "Repair, cleaning & maintenance",
        icon: "home",
        color: "#acd18c",
        aliases: [
            "home maintenance",
            "repairs"
        ]
    },
    {
        name: "Automobiles",
        description: "Vehicle care, parts & accessories",
        icon: "auto",
        color: "#f9b284",
        aliases: [
            "automotive",
            "auto"
        ]
    },
    {
        name: "Textiles & Apparel",
        description: "Fabrics, clothing & garment suppliers",
        icon: "textile",
        color: "#e6b5ff",
        aliases: [
            "textile",
            "apparel",
            "fabric"
        ]
    },
    {
        name: "Industrial Supplies",
        description: "Tools, machinery & components",
        icon: "industrial",
        color: "#8fafff",
        aliases: [
            "industry",
            "industrial",
            "engineering"
        ]
    },
    {
        name: "Construction",
        description: "Building materials & contractors",
        icon: "construction",
        color: "#e9d295",
        aliases: [
            "building",
            "construction"
        ]
    },
    {
        name: "Education",
        description: "Training, tutors & learning resources",
        icon: "education",
        color: "#b5d3ff",
        aliases: [
            "learning",
            "education",
            "courses"
        ]
    },
    {
        name: "Business Services",
        description: "Printing, design, IT & consulting",
        icon: "business",
        color: "#9be1c9",
        aliases: [
            "business solutions",
            "services"
        ]
    }
];
const cities = [
    {
        name: "Coimbatore",
        state: "Tamil Nadu",
        areas: [
            "RS Puram",
            "Peelamedu",
            "Gandhipuram",
            "Saibaba Colony"
        ]
    },
    {
        name: "Chennai",
        state: "Tamil Nadu",
        areas: [
            "Anna Nagar",
            "T. Nagar",
            "Velachery",
            "Guindy"
        ]
    },
    {
        name: "Bengaluru",
        state: "Karnataka",
        areas: [
            "Indiranagar",
            "Whitefield",
            "Koramangala",
            "Jayanagar"
        ]
    },
    {
        name: "Hyderabad",
        state: "Telangana",
        areas: [
            "Madhapur",
            "Gachibowli",
            "Kukatpally",
            "Secunderabad"
        ]
    },
    {
        name: "Mumbai",
        state: "Maharashtra",
        areas: [
            "Andheri",
            "Dadar",
            "Powai",
            "Borivali"
        ]
    },
    {
        name: "Delhi",
        state: "Delhi",
        areas: [
            "Dwarka",
            "Rohini",
            "Lajpat Nagar",
            "Karol Bagh"
        ]
    }
];
const businessTypes = [
    "Retailer",
    "Service provider",
    "Manufacturer",
    "Wholesaler"
];
const availabilityLabels = {
    in_stock: "In stock",
    made_to_order: "Made to order",
    booking_open: "Booking open",
    on_enquiry: "On enquiry"
};
const examples = {
    Groceries: [
        {
            name: "Greenbasket Market",
            type: "Retailer",
            offer: "Fresh vegetables & daily essentials",
            products: [
                "Fresh vegetables",
                "Seasonal fruit",
                "Rice",
                "Pantry staples"
            ],
            price: "₹40 / pack",
            description: "A neighbourhood grocery concept stocking farm-fresh produce, grains, and everyday household essentials.",
            availability: "in_stock",
            deliveryAvailable: true
        },
        {
            name: "Harvestlane Traders",
            type: "Wholesaler",
            offer: "Rice, pulses & bulk groceries",
            products: [
                "Rice",
                "Dal",
                "Pulses",
                "Cooking oil"
            ],
            price: "₹55 / kg",
            moq: "25 kg",
            description: "A bulk grocery supplier concept serving kirana stores, cloud kitchens, and event caterers with consistent staple sourcing.",
            availability: "in_stock",
            deliveryAvailable: true
        }
    ],
    Electronics: [
        {
            name: "Pixelnest Electronics",
            type: "Retailer",
            offer: "Laptops, mobiles & accessories",
            products: [
                "Laptops",
                "Smartphones",
                "Headphones",
                "Chargers",
                "Gaming laptops",
                "Laptop accessories"
            ],
            price: "₹699 / accessory",
            description: "A consumer electronics concept offering everyday notebooks, mobile devices, audio gear, and reliable charging accessories.",
            availability: "in_stock",
            deliveryAvailable: true
        },
        {
            name: "Circuitbay Systems",
            type: "Wholesaler",
            offer: "Computer parts & networking equipment",
            products: [
                "SSD",
                "RAM",
                "Routers",
                "Computer accessories"
            ],
            price: "₹850 / unit",
            moq: "5 units",
            description: "A computer hardware supply concept supporting offices, system integrators, and retail electronics outlets.",
            availability: "in_stock",
            deliveryAvailable: true
        }
    ],
    Gifts: [
        {
            name: "Petal & Parcel",
            type: "Retailer",
            offer: "Flowers & customised gift hampers",
            products: [
                "Flower bouquets",
                "Gift baskets",
                "Personalised mugs",
                "Cards"
            ],
            price: "₹399 / gift",
            description: "A gifting studio concept curating celebration hampers, fresh bouquets, and thoughtful keepsake bundles.",
            availability: "in_stock",
            deliveryAvailable: true
        },
        {
            name: "Ribboncraft Gifts",
            type: "Manufacturer",
            offer: "Bulk corporate gifts",
            products: [
                "Branded notebooks",
                "Gift boxes",
                "Trophies",
                "Custom merchandise"
            ],
            price: "₹180 / piece",
            moq: "25 pieces",
            description: "A personalised gift manufacturing concept designed for corporate onboarding kits, conferences, and festive campaigns.",
            availability: "made_to_order",
            deliveryAvailable: true
        }
    ],
    Salons: [
        {
            name: "Velvetstrand Studio",
            type: "Service provider",
            offer: "Haircuts, styling & grooming",
            products: [
                "Haircut",
                "Hair styling",
                "Beard grooming",
                "Hair spa"
            ],
            price: "₹350 / service",
            description: "A contemporary salon concept offering everyday haircuts, textured styling, and restorative hair spa treatments.",
            availability: "booking_open",
            deliveryAvailable: false
        },
        {
            name: "Glowleaf Beauty",
            type: "Service provider",
            offer: "Beauty & occasion makeup",
            products: [
                "Facial",
                "Makeup",
                "Manicure",
                "Bridal styling"
            ],
            price: "₹600 / service",
            description: "A beauty studio concept specialising in skin care rituals, manicures, and occasion makeup appointments.",
            availability: "booking_open",
            deliveryAvailable: true
        }
    ],
    Hotels: [
        {
            name: "Cedarstay Rooms",
            type: "Service provider",
            offer: "Comfortable business & leisure stays",
            products: [
                "Standard room",
                "Deluxe room",
                "Wi-Fi",
                "Breakfast"
            ],
            price: "₹1,600 / night",
            description: "A modern city hotel concept with well-lit rooms, work-friendly desks, and flexible check-in for business travel.",
            availability: "booking_open",
            deliveryAvailable: false
        },
        {
            name: "Havenbridge Inn",
            type: "Service provider",
            offer: "Short stays & serviced accommodation",
            products: [
                "Family room",
                "Extended stay",
                "Serviced apartment",
                "Parking"
            ],
            price: "₹1,950 / night",
            description: "A guest accommodation concept suited for visiting families, relocation stays, and extended project assignments.",
            availability: "booking_open",
            deliveryAvailable: false
        }
    ],
    Restaurants: [
        {
            name: "Saffronlane Kitchen",
            type: "Service provider",
            offer: "South Indian meals & snacks",
            products: [
                "Meals",
                "Dosa",
                "Biryani",
                "Takeaway"
            ],
            price: "₹180 / meal",
            description: "A casual dining concept focused on comforting regional meals, crisp dosas, biryani, and speedy takeaway boxes.",
            availability: "in_stock",
            deliveryAvailable: true
        },
        {
            name: "Gatherplate Catering",
            type: "Service provider",
            offer: "Event & corporate catering",
            products: [
                "Buffet",
                "Office lunch",
                "Wedding catering",
                "Snack boxes"
            ],
            price: "₹250 / person",
            moq: "20 people",
            description: "An event catering concept handling weekday office lunches, conference snack boxes, and full festive buffets.",
            availability: "booking_open",
            deliveryAvailable: true
        }
    ],
    Healthcare: [
        {
            name: "Clearpath Wellness",
            type: "Service provider",
            offer: "General clinic & wellness appointments",
            products: [
                "General consultation",
                "Wellness visit",
                "Health check"
            ],
            price: "₹500 / visit",
            description: "A fictional clinic listing for demonstrating healthcare category discovery; not a source of medical advice.",
            availability: "booking_open",
            deliveryAvailable: false
        },
        {
            name: "Orchard Diagnostics",
            type: "Service provider",
            offer: "Diagnostic lab & health check appointments",
            products: [
                "Blood test",
                "Health check",
                "Lab screening"
            ],
            price: "₹750 / package",
            description: "A fictional diagnostic centre concept. No appointments or clinical services are available in this demo.",
            availability: "booking_open",
            deliveryAvailable: true
        }
    ],
    "Home Services": [
        {
            name: "Fixhaven Services",
            type: "Service provider",
            offer: "Plumbing, electrical & home repairs",
            products: [
                "Plumbing",
                "Electrician",
                "Home repair",
                "AC service"
            ],
            price: "₹299 / visit",
            description: "A home maintenance service concept covering plumbing leaks, electrical diagnostics, appliance checks, and routine repairs.",
            availability: "booking_open",
            deliveryAvailable: true
        },
        {
            name: "Neatspace Care",
            type: "Service provider",
            offer: "Home & office deep cleaning",
            products: [
                "Home cleaning",
                "Office cleaning",
                "Sofa cleaning",
                "Deep cleaning"
            ],
            price: "₹899 / service",
            description: "A cleaning service concept focused on thorough kitchen, bathroom, upholstery, and commercial workspace care.",
            availability: "booking_open",
            deliveryAvailable: true
        }
    ],
    Automobiles: [
        {
            name: "Torquecrest Auto",
            type: "Service provider",
            offer: "Car and bike servicing",
            products: [
                "Car service",
                "Bike service",
                "Oil change",
                "Vehicle repair"
            ],
            price: "₹799 / service",
            description: "An automobile workshop concept offering periodic servicing, brake inspections, oil changes, and tune-ups.",
            availability: "booking_open",
            deliveryAvailable: false
        },
        {
            name: "Roadline Components",
            type: "Wholesaler",
            offer: "Automotive parts & accessories",
            products: [
                "Brake pads",
                "Filters",
                "Car accessories",
                "Spare parts"
            ],
            price: "₹350 / unit",
            moq: "10 units",
            description: "An automotive parts supply concept stocking replacement brake components, filters, and workshop accessories.",
            availability: "in_stock",
            deliveryAvailable: true
        }
    ],
    "Textiles & Apparel": [
        {
            name: "Loomcrest Textiles",
            type: "Manufacturer",
            offer: "Cotton fabrics & woven materials",
            products: [
                "Cotton fabric",
                "Woven fabric",
                "Yarn",
                "Uniform fabric"
            ],
            price: "₹120 / metre",
            moq: "50 metres",
            description: "A textile manufacturer concept serving garment studios, uniform buyers, and regional apparel brands.",
            availability: "made_to_order",
            deliveryAvailable: true
        },
        {
            name: "Threadbay Apparel",
            type: "Wholesaler",
            offer: "Ready-made garments & uniforms",
            products: [
                "T-shirts",
                "Shirts",
                "Uniforms",
                "Garments"
            ],
            price: "₹220 / piece",
            moq: "20 pieces",
            description: "A garment supplier concept offering ready-to-dispatch basics, team uniforms, and custom-sized bulk runs.",
            availability: "in_stock",
            deliveryAvailable: true
        }
    ],
    "Industrial Supplies": [
        {
            name: "Forgeline Industries",
            type: "Manufacturer",
            offer: "Industrial pumps & motors",
            products: [
                "Water pump",
                "Industrial motor",
                "Centrifugal pump",
                "Machinery"
            ],
            price: "₹3,800 / unit",
            moq: "2 units",
            description: "An industrial equipment concept supporting plant maintenance teams, OEM assemblers, and technical procurement.",
            availability: "made_to_order",
            deliveryAvailable: true
        },
        {
            name: "Gearbridge Tools",
            type: "Wholesaler",
            offer: "Hand tools & engineering components",
            products: [
                "Hand tools",
                "Bearings",
                "Fasteners",
                "Power tools"
            ],
            price: "₹290 / unit",
            moq: "10 units",
            description: "An engineering supply concept supplying workshops, fabricators, and contractors with tools and hardware.",
            availability: "in_stock",
            deliveryAvailable: true
        }
    ],
    Construction: [
        {
            name: "Stonegrid Materials",
            type: "Wholesaler",
            offer: "Cement, tiles & building supplies",
            products: [
                "Cement",
                "Tiles",
                "Steel",
                "Building materials"
            ],
            price: "₹360 / bag",
            moq: "20 bags",
            description: "A construction materials concept supplying residential builds, interior renovations, and site procurement teams.",
            availability: "in_stock",
            deliveryAvailable: true
        },
        {
            name: "Buildhaven Works",
            type: "Service provider",
            offer: "Renovation & civil contracting",
            products: [
                "Renovation",
                "Civil work",
                "Painting",
                "Interior work"
            ],
            price: "Quote on enquiry",
            description: "A contractor concept handling turnkey interior remodelling, civil alterations, and exterior painting works.",
            availability: "on_enquiry",
            deliveryAvailable: false
        }
    ],
    Education: [
        {
            name: "Brightpath Learning",
            type: "Service provider",
            offer: "School tuition & academic coaching",
            products: [
                "Math tuition",
                "Science tuition",
                "Online classes",
                "Exam preparation"
            ],
            price: "₹1,200 / month",
            description: "A tutoring concept supporting school learners with structured math, science, and exam-readiness batches.",
            availability: "booking_open",
            deliveryAvailable: false
        },
        {
            name: "Skillnest Academy",
            type: "Service provider",
            offer: "Technology & professional training",
            products: [
                "Python",
                "React",
                "Computer training",
                "Design courses"
            ],
            price: "₹2,500 / course",
            description: "A career skills training concept offering practical software, web development, and product design cohorts.",
            availability: "booking_open",
            deliveryAvailable: false
        }
    ],
    "Business Services": [
        {
            name: "Paperbeam Prints",
            type: "Manufacturer",
            offer: "Commercial printing & packaging",
            products: [
                "Business cards",
                "Brochures",
                "Labels",
                "Packaging"
            ],
            price: "₹250 / order",
            moq: "100 pieces",
            description: "A business printing concept producing rigid boxes, matte brochures, stickers, and retail packaging sleeves.",
            availability: "made_to_order",
            deliveryAvailable: true
        },
        {
            name: "Stackleaf Solutions",
            type: "Service provider",
            offer: "Web design & business software",
            products: [
                "Website development",
                "Software",
                "Brand design",
                "IT consulting"
            ],
            price: "Quote on enquiry",
            description: "A digital services concept partnering with growing businesses on web platforms, brand identity, and internal tools.",
            availability: "on_enquiry",
            deliveryAvailable: true
        }
    ]
};
function getBusinessDisplayName(listing) {
    return listing.name.split(" · ")[0];
}
function groupBranches(results) {
    const groups = new Map();
    for (const listing of results){
        const name = getBusinessDisplayName(listing);
        const branches = groups.get(name);
        if (branches) branches.push(listing);
        else groups.set(name, [
            listing
        ]);
    }
    return Array.from(groups, ([name, branches])=>({
            name,
            branches
        }));
}
function isVerifiedListing(listing) {
    return listing.verified === true;
}
function getVendorInitials(name) {
    const clean = name.split(" · ")[0].replace(/[^\p{L}\p{N}\s]+/gu, " ").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return "ZB";
}
function parsePriceParts(price) {
    const slashIndex = price.indexOf(" / ");
    if (slashIndex === -1) return {
        value: price,
        unit: null
    };
    return {
        value: price.slice(0, slashIndex).trim(),
        unit: price.slice(slashIndex + 3).trim()
    };
}
function parseNumericPrice(price) {
    const match = price.match(/₹\s*([\d,]+(?:\.\d+)?)/);
    if (!match) return null;
    const parsed = Number(match[1].replace(/,/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
}
function parseQuantityInput(raw) {
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
    if (!match) return null;
    const value = Number(match[1]);
    if (!Number.isFinite(value) || value <= 0) return null;
    const unit = match[2].trim().toLowerCase() || null;
    return {
        value,
        unit
    };
}
const everyDay = [
    0,
    1,
    2,
    3,
    4,
    5,
    6
];
const monSat = [
    1,
    2,
    3,
    4,
    5,
    6
];
function sampleHours(category, type) {
    if (category === "Hotels") return {
        days: everyDay,
        start: 0,
        end: 1440
    };
    if (category === "Restaurants") return {
        days: everyDay,
        start: 660,
        end: 60
    };
    if (type === "Manufacturer" || type === "Wholesaler") return {
        days: monSat,
        start: 540,
        end: 1080
    };
    if (category === "Groceries") return {
        days: everyDay,
        start: 480,
        end: 1260
    };
    return {
        days: everyDay,
        start: 600,
        end: 1140
    };
}
const indiaClock = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
});
function getIndiaTime(now = new Date()) {
    const parts = indiaClock.formatToParts(now);
    const part = (type)=>parts.find((p)=>p.type === type)?.value;
    return {
        day: [
            "Sun",
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat"
        ].indexOf(part("weekday") ?? ""),
        minute: Number(part("hour")) * 60 + Number(part("minute"))
    };
}
function isOpenAt(hours, time) {
    const { day, minute } = time;
    if (hours.start < hours.end) return hours.days.includes(day) && minute >= hours.start && minute < hours.end;
    if (hours.start > hours.end) return hours.days.includes(day) && minute >= hours.start || hours.days.includes((day + 6) % 7) && minute < hours.end;
    return false;
}
function isOpenNow(listing, now = new Date()) {
    return isOpenAt(listing.hours, getIndiaTime(now));
}
function clockLabel(minutes) {
    const h = Math.floor(minutes / 60) % 24;
    return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
function formatBusinessHours(hours) {
    const days = hours.days.length === 7 ? "Daily" : "Mon–Sat";
    return hours.start === 0 && hours.end === 1440 ? "24 hours · daily" : `${days} · ${clockLabel(hours.start)}–${clockLabel(hours.end)} IST`;
}
const sampleReviewAuthors = [
    {
        author: "Ananya R.",
        role: "Retail buyer"
    },
    {
        author: "Karthik M.",
        role: "Procurement lead"
    },
    {
        author: "Priya S.",
        role: "Small business owner"
    },
    {
        author: "Rohan D.",
        role: "Operations manager"
    },
    {
        author: "Meera N.",
        role: "Local customer"
    },
    {
        author: "Arjun K.",
        role: "Office administrator"
    }
];
const sampleReviewDates = [
    "2 weeks ago",
    "1 month ago",
    "2 months ago",
    "3 months ago",
    "5 days ago"
];
function buildProductDetails(seed, basePrice, unit) {
    return seed.products.map((product, idx)=>{
        const scaledPrice = basePrice === null ? undefined : `From ₹${Math.max(10, Math.round(basePrice * (1 + idx * 0.18))).toLocaleString("en-IN")}${unit ? ` / ${unit}` : ""}`;
        const descriptor = seed.type === "Manufacturer" ? `Manufactured to specification with consistent batch quality. Indicative option under ${seed.offer.toLowerCase()}.` : seed.type === "Wholesaler" ? `Available for bulk trade sourcing with repeatable restocking cycles. Part of ${seed.offer.toLowerCase()}.` : seed.type === "Service provider" ? `Structured ${seed.type.toLowerCase()} option tailored around ${product.toLowerCase()} requirements.` : `Ready-to-browse retail option selected from ${seed.offer.toLowerCase()}.`;
        return {
            name: product,
            description: descriptor,
            price: scaledPrice
        };
    });
}
function buildSampleReviews(id, seed, baseRating, n) {
    const comments = [
        `Clear pricing structure and straightforward communication for ${seed.products[0].toLowerCase()}.`,
        `Demo feedback: smooth discovery experience and well-organised details around ${seed.offer.toLowerCase()}.`,
        `Sample note highlighting prompt response expectations and transparent ${seed.moq ? `MOQ (${seed.moq})` : "order flexibility"}.`
    ];
    return [
        0,
        1,
        2
    ].map((i)=>{
        const person = sampleReviewAuthors[(n + i * 2) % sampleReviewAuthors.length];
        const delta = i === 0 ? 0.2 : i === 1 ? 0 : -0.3;
        const score = Math.min(5, Math.max(3.5, Math.round((baseRating + delta) * 2) / 2));
        return {
            id: `${id}-rev-${i}`,
            author: person.author,
            role: person.role,
            rating: score,
            date: sampleReviewDates[(n + i) % sampleReviewDates.length],
            comment: comments[i]
        };
    });
}
const listings = [
    0,
    1
].flatMap((variant)=>cities.flatMap((city, cityIndex)=>directoryCategories.map((cat, catIndex)=>{
            const seed = examples[cat.name][variant];
            const n = cityIndex * 13 + catIndex * 7 + variant * 11;
            const id = `demo-${cityIndex}-${catIndex}-${variant}`;
            const rating = (37 + n % 13) / 10;
            const reviews = 12 + n * 19 % 187;
            const priceParts = parsePriceParts(seed.price);
            const priceValue = parseNumericPrice(seed.price);
            const parsedMoq = parseQuantityInput(seed.moq);
            const locality = city.areas[(catIndex + variant * 2) % city.areas.length];
            const altArea = city.areas[(catIndex + variant * 2 + 1) % city.areas.length];
            const availability = seed.availability ?? (priceValue === null ? "on_enquiry" : "in_stock");
            const deliveryAvailable = seed.deliveryAvailable ?? (seed.type === "Wholesaler" || seed.type === "Manufacturer");
            const distanceKm = Math.round((1.4 + n * 17 % 124 / 10) * 10) / 10;
            const addedDaysAgo = 1 + n * 7 % 85;
            const featured = (cityIndex + catIndex + variant) % 9 === 0 || catIndex % 4 === 0 && cityIndex === 0 && variant === 1;
            const popularScore = Math.round((rating * 18 + Math.min(reviews / 3, 45) + (seed.type === "Wholesaler" || seed.type === "Manufacturer" ? 12 : 4)) * 10) / 10;
            return {
                ...seed,
                id,
                name: `${seed.name} · ${city.name}`,
                category: cat.name,
                city: city.name,
                state: city.state,
                locality,
                rating,
                reviews,
                response: [
                    "Within an hour",
                    "Same day",
                    "Within 24 hours"
                ][n % 3],
                hours: sampleHours(cat.name, seed.type),
                priceValue,
                priceUnit: priceParts.unit,
                moqValue: parsedMoq?.value ?? null,
                moqUnit: parsedMoq?.unit ?? null,
                availability,
                deliveryAvailable,
                distanceKm,
                addedDaysAgo,
                featured,
                popularScore,
                serviceArea: `${locality}, ${altArea} & greater ${city.name}`,
                productDetails: buildProductDetails(seed, priceValue, priceParts.unit),
                sampleReviews: buildSampleReviews(id, seed, rating, n)
            };
        })));
const initialFilters = {
    query: "",
    city: "",
    locality: "",
    category: "",
    type: "",
    minRating: false,
    openNow: false,
    sort: "recommended",
    savedOnly: false,
    minPrice: "",
    maxPrice: "",
    maxMoq: "",
    availability: "",
    deliveryOnly: false,
    maxDistance: ""
};
const MAX_QUERY_LENGTH = 120;
const MAX_COMPARE = 3;
const tidyQuery = (value)=>value.trim().replace(/\s+/gu, " ").slice(0, MAX_QUERY_LENGTH).trim();
const normalize = (value)=>value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const singular = (word)=>word.endsWith("ies") && word.length > 4 ? word.slice(0, -3) + "y" : word.endsWith("s") && !word.endsWith("ss") && word.length > 3 ? word.slice(0, -1) : word;
const words = (value)=>normalize(value).split(" ").filter(Boolean).map(singular);
const stopWords = new Set([
    "and",
    "in",
    "for",
    "the",
    "a",
    "an",
    "of"
]);
const fieldIndex = new Map(listings.map((listing)=>{
    const cat = directoryCategories.find((c)=>c.name === listing.category);
    const name = words(listing.name);
    const offer = words(listing.offer);
    const products = words(listing.products.join(" "));
    const category = words([
        listing.category,
        ...cat.aliases
    ].join(" "));
    const location = words([
        listing.city,
        listing.locality,
        listing.state
    ].join(" "));
    const all = words([
        listing.name,
        listing.category,
        ...cat.aliases,
        listing.offer,
        ...listing.products,
        listing.description,
        listing.type,
        listing.city,
        listing.locality,
        listing.state
    ].join(" "));
    return [
        listing.id,
        {
            name,
            offer,
            products,
            category,
            location,
            all,
            normalizedName: normalize(listing.name)
        }
    ];
}));
function matchesTokens(listingId, tokens) {
    const terms = fieldIndex.get(listingId).all;
    return tokens.every((token)=>terms.some((term)=>term === token || token.length >= 3 && term.startsWith(token)));
}
function computeRecommendationScore(listing, filters, now = new Date()) {
    const clock = getIndiaTime(now);
    const idx = fieldIndex.get(listing.id);
    const query = tidyQuery(filters.query);
    const tokens = [
        ...new Set(words(query).filter((token)=>!stopWords.has(token)))
    ];
    let score = 0;
    if (tokens.length > 0) {
        const normalizedQuery = normalize(query);
        if (idx.normalizedName.includes(normalizedQuery)) score += 40;
        for (const token of tokens){
            if (idx.products.some((t)=>t === token)) score += 18;
            else if (idx.offer.some((t)=>t === token)) score += 16;
            else if (idx.name.some((t)=>t === token)) score += 14;
            else if (idx.category.some((t)=>t === token)) score += 12;
            else if (idx.location.some((t)=>t === token)) score += 10;
            else if (idx.all.some((t)=>token.length >= 3 && t.startsWith(token))) score += 8;
            else if (idx.all.some((t)=>t === token)) score += 5;
        }
    }
    if (filters.city && listing.city === filters.city) score += 18;
    if (filters.locality && listing.locality === filters.locality) score += 10;
    if (filters.category && listing.category === filters.category) score += 16;
    score += (listing.rating - 3) * 8;
    score += Math.min(listing.reviews / 25, 8);
    if (isOpenAt(listing.hours, clock)) score += 8;
    if (listing.availability === "in_stock" || listing.availability === "booking_open") score += 6;
    else if (listing.availability === "made_to_order") score += 3;
    if (listing.featured) score += 4;
    return Math.round(score * 100) / 100;
}
function parseOptionalFilterNumber(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const value = Number(trimmed);
    return Number.isFinite(value) && value >= 0 ? value : null;
}
function filterListings(filters, savedIds = [], now = new Date()) {
    const query = tidyQuery(filters.query);
    const tokens = [
        ...new Set(words(query).filter((token)=>!stopWords.has(token)))
    ];
    if (query && !tokens.length) return [];
    const saved = new Set(savedIds);
    const clock = getIndiaTime(now);
    const minPrice = parseOptionalFilterNumber(filters.minPrice);
    const maxPrice = parseOptionalFilterNumber(filters.maxPrice);
    const maxMoq = parseOptionalFilterNumber(filters.maxMoq);
    const maxDistance = parseOptionalFilterNumber(filters.maxDistance);
    const matches = listings.filter((listing)=>{
        if (filters.city && listing.city !== filters.city) return false;
        if (filters.locality && listing.locality !== filters.locality) return false;
        if (filters.category && listing.category !== filters.category) return false;
        if (filters.type && listing.type !== filters.type) return false;
        if (filters.minRating && listing.rating < 4) return false;
        if (filters.openNow && !isOpenAt(listing.hours, clock)) return false;
        if (filters.savedOnly && !saved.has(listing.id)) return false;
        if (filters.availability && listing.availability !== filters.availability) return false;
        if (filters.deliveryOnly && !listing.deliveryAvailable) return false;
        if (minPrice !== null) {
            if (listing.priceValue === null || listing.priceValue < minPrice) return false;
        }
        if (maxPrice !== null) {
            if (listing.priceValue === null || listing.priceValue > maxPrice) return false;
        }
        if (maxMoq !== null) {
            if (listing.moqValue !== null && listing.moqValue > maxMoq) return false;
            if (listing.availability === "on_enquiry") return false;
        }
        if (maxDistance !== null && listing.distanceKm > maxDistance) return false;
        return matchesTokens(listing.id, tokens);
    });
    if (filters.sort === "recommended") {
        const scores = new Map(matches.map((l)=>[
                l.id,
                computeRecommendationScore(l, filters, now)
            ]));
        matches.sort((a, b)=>scores.get(b.id) - scores.get(a.id) || b.rating - a.rating || b.reviews - a.reviews || a.id.localeCompare(b.id));
    } else if (filters.sort === "rating") {
        matches.sort((a, b)=>b.rating - a.rating || b.reviews - a.reviews);
    } else if (filters.sort === "reviews") {
        matches.sort((a, b)=>b.reviews - a.reviews || b.rating - a.rating);
    } else if (filters.sort === "name") {
        matches.sort((a, b)=>a.name.localeCompare(b.name));
    } else if (filters.sort === "price_asc") {
        matches.sort((a, b)=>(a.priceValue ?? Number.POSITIVE_INFINITY) - (b.priceValue ?? Number.POSITIVE_INFINITY) || b.rating - a.rating);
    } else if (filters.sort === "price_desc") {
        matches.sort((a, b)=>(b.priceValue ?? -1) - (a.priceValue ?? -1) || b.rating - a.rating);
    }
    return matches;
}
function toggleComparison(ids, id) {
    if (ids.includes(id)) return ids.filter((value)=>value !== id);
    if (ids.length >= MAX_COMPARE || !listings.some((listing)=>listing.id === id)) return ids;
    return [
        ...ids,
        id
    ];
}
function evaluateQuantityFit(listing, quantity) {
    const parsed = parseQuantityInput(quantity);
    if (!parsed) return {
        status: "unspecified",
        label: listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"
    };
    if (listing.availability === "on_enquiry") {
        return {
            status: "quote",
            label: "Confirm qty on enquiry",
            requested: parsed.value
        };
    }
    if (listing.moqValue === null) {
        return {
            status: "no_moq",
            label: "No minimum order",
            requested: parsed.value
        };
    }
    if (parsed.value >= listing.moqValue) {
        return {
            status: "meets_moq",
            label: `Meets MOQ (${listing.moq})`,
            requested: parsed.value,
            moq: listing.moqValue,
            moqUnit: listing.moqUnit
        };
    }
    return {
        status: "below_moq",
        label: `Below MOQ (${listing.moq})`,
        requested: parsed.value,
        moq: listing.moqValue,
        moqUnit: listing.moqUnit
    };
}
function matchRequirement(requirement, options) {
    const product = tidyQuery(requirement.product);
    if (!product || requirement.product.length > MAX_QUERY_LENGTH || requirement.quantity.length > 80) return [];
    if (requirement.city && !cities.some((city)=>city.name === requirement.city)) return [];
    if (requirement.category && !directoryCategories.some((cat)=>cat.name === requirement.category)) return [];
    const results = filterListings({
        ...initialFilters,
        query: product,
        city: requirement.city,
        category: requirement.category,
        sort: "rating"
    });
    if (options?.filterByMoq && parseQuantityInput(requirement.quantity)) {
        return results.filter((listing)=>{
            const fit = evaluateQuantityFit(listing, requirement.quantity);
            return fit.status === "meets_moq" || fit.status === "no_moq";
        });
    }
    return results;
}
const popularSearches = [
    "Laptops",
    "Rice & pulses",
    "Cotton fabric",
    "Gift hampers",
    "Car service",
    "Industrial pumps",
    "Home cleaning",
    "Packaging"
];
function getSearchSuggestions(rawQuery, city = "") {
    const query = tidyQuery(rawQuery);
    const norm = normalize(query);
    if (!norm) return [];
    const suggestions = [];
    const seenLabels = new Set();
    const scoped = city ? listings.filter((l)=>l.city === city) : listings;
    const push = (item)=>{
        const key = `${item.kind}:${item.label.toLowerCase()}`;
        if (seenLabels.has(key)) return;
        seenLabels.add(key);
        suggestions.push(item);
    };
    // 1. Direct product matches from catalog
    const productCounts = new Map();
    for (const listing of scoped){
        for (const product of listing.products){
            const pNorm = normalize(product);
            if (pNorm.includes(norm) || words(product).some((w)=>norm.length >= 2 && w.startsWith(singular(norm.split(" ")[0])))) {
                const entry = productCounts.get(product);
                if (entry) entry.count += 1;
                else productCounts.set(product, {
                    category: listing.category,
                    count: 1
                });
            }
        }
    }
    for (const [product, info] of [
        ...productCounts.entries()
    ].sort((a, b)=>b[1].count - a[1].count).slice(0, 4)){
        push({
            id: `prod-${product}`,
            label: product,
            subtitle: `${info.category} · ${info.count} ${info.count === 1 ? "listing" : "listings"}`,
            kind: "product",
            query: product,
            category: info.category,
            matchCount: info.count
        });
    }
    // 2. Category + supplier-type shortcuts (e.g. "Electronics wholesalers")
    const matchedCategories = directoryCategories.filter((cat)=>normalize(cat.name).includes(norm) || cat.aliases.some((a)=>normalize(a).includes(norm)) || scoped.some((l)=>l.category === cat.name && l.products.some((p)=>normalize(p).includes(norm))));
    for (const cat of matchedCategories.slice(0, 2)){
        const catCount = scoped.filter((l)=>l.category === cat.name).length;
        push({
            id: `cat-${cat.name}`,
            label: cat.name,
            subtitle: `Category · ${catCount} ${catCount === 1 ? "business" : "businesses"}`,
            kind: "category",
            query: "",
            category: cat.name,
            matchCount: catCount
        });
        const wholesalerCount = scoped.filter((l)=>l.category === cat.name && l.type === "Wholesaler").length;
        if (wholesalerCount > 0) {
            push({
                id: `type-${cat.name}-wholesaler`,
                label: `${cat.name} wholesalers`,
                subtitle: `Bulk suppliers · ${wholesalerCount} ${wholesalerCount === 1 ? "listing" : "listings"}`,
                kind: "supplier_type",
                query: "",
                category: cat.name,
                type: "Wholesaler",
                matchCount: wholesalerCount
            });
        }
    }
    // 3. Direct business matches
    const seenNames = new Set();
    for (const listing of scoped){
        const display = getBusinessDisplayName(listing);
        if (seenNames.has(display)) continue;
        if (normalize(display).includes(norm) || normalize(listing.offer).includes(norm)) {
            seenNames.add(display);
            push({
                id: `biz-${listing.id}`,
                label: display,
                subtitle: `${listing.category} · ${listing.locality}, ${listing.city}`,
                kind: "business",
                query: display,
                listingId: listing.id
            });
            if (suggestions.length >= 7) break;
        }
    }
    return suggestions.slice(0, 7);
}
const featuredTabs = [
    {
        id: "featured",
        label: "Featured",
        description: "Curated demo picks across popular marketplace categories."
    },
    {
        id: "suppliers",
        label: "Popular suppliers",
        description: "Manufacturers and wholesalers highlighted for demo trade sourcing."
    },
    {
        id: "top_rated",
        label: "Top rated",
        description: "Highest-rated illustrative listings by score and review volume."
    },
    {
        id: "recent",
        label: "Recently added",
        description: "Newest demo records added to the prototype catalogue."
    },
    {
        id: "nearby",
        label: "Near your city",
        description: "Closest illustrative businesses relative to city centre."
    }
];
function getFeaturedListings(tab, city = "", limit = 8) {
    const pool = city ? listings.filter((l)=>l.city === city) : listings;
    const source = pool.length >= 4 ? pool : listings;
    const copy = [
        ...source
    ];
    if (tab === "featured") {
        return copy.sort((a, b)=>Number(b.featured) - Number(a.featured) || b.popularScore - a.popularScore).slice(0, limit);
    }
    if (tab === "suppliers") {
        return copy.filter((l)=>l.type === "Wholesaler" || l.type === "Manufacturer").sort((a, b)=>b.popularScore - a.popularScore || b.reviews - a.reviews).slice(0, limit);
    }
    if (tab === "top_rated") {
        return copy.sort((a, b)=>b.rating - a.rating || b.reviews - a.reviews).slice(0, limit);
    }
    if (tab === "recent") {
        return copy.sort((a, b)=>a.addedDaysAgo - b.addedDaysAgo || b.rating - a.rating).slice(0, limit);
    }
    return copy.sort((a, b)=>a.distanceKm - b.distanceKm || b.rating - a.rating).slice(0, limit);
}
function getListingById(id) {
    if (!id) return undefined;
    return listings.find((l)=>l.id === id);
}
function getRelatedListings(listing, limit = 4) {
    return listings.filter((item)=>item.id !== listing.id && (item.category === listing.category || item.city === listing.city)).sort((a, b)=>Number(b.category === listing.category && b.city === listing.city) - Number(a.category === listing.category && a.city === listing.city) || Number(b.category === listing.category) - Number(a.category === listing.category) || b.rating - a.rating).slice(0, limit);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/sectors.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "sectors",
    ()=>sectors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/sound-1280.webp.mjs { IMAGE => "[project]/src/assets/window/sound-1280.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$640$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/sound-640.webp.mjs { IMAGE => "[project]/src/assets/window/sound-640.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/sound-1280-thumb.webp.mjs { IMAGE => "[project]/src/assets/window/sound-1280-thumb.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/earbud.webp.mjs { IMAGE => "[project]/src/assets/window/earbud.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/speaker.webp.mjs { IMAGE => "[project]/src/assets/window/speaker.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/table-1280.webp.mjs { IMAGE => "[project]/src/assets/window/table-1280.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/table-640.webp.mjs { IMAGE => "[project]/src/assets/window/table-640.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/table-1280-thumb.webp.mjs { IMAGE => "[project]/src/assets/window/table-1280-thumb.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/chutney.webp.mjs { IMAGE => "[project]/src/assets/window/chutney.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/leaf-left.webp.mjs { IMAGE => "[project]/src/assets/window/leaf-left.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/leaf-right.webp.mjs { IMAGE => "[project]/src/assets/window/leaf-right.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/loom.webp.mjs { IMAGE => "[project]/src/assets/window/loom.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/loom-thumb.webp.mjs { IMAGE => "[project]/src/assets/window/loom-thumb.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/spool.webp.mjs { IMAGE => "[project]/src/assets/window/spool.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/bag.webp.mjs { IMAGE => "[project]/src/assets/window/bag.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/apple.webp.mjs { IMAGE => "[project]/src/assets/window/apple.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/apple-thumb.webp.mjs { IMAGE => "[project]/src/assets/window/apple-thumb.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/apple-leaf.webp.mjs { IMAGE => "[project]/src/assets/window/apple-leaf.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/gift.webp.mjs { IMAGE => "[project]/src/assets/window/gift.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/gift-thumb.webp.mjs { IMAGE => "[project]/src/assets/window/gift-thumb.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/src/assets/window/ribbon.webp.mjs { IMAGE => "[project]/src/assets/window/ribbon.webp (static in ecmascript, tag client)" } [client] (structured image object with data url, ecmascript)');
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const sectors = [
    {
        word: "SOUND",
        name: "Electronics",
        category: "Electronics",
        description: "Graphite headphones with brushed aluminium hinges, a woven speaker and an earbud.",
        colour: "#293c8e",
        light: "#c0cffa",
        gradient: [
            "#3d5ee0",
            "#0e1854"
        ],
        thumb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        small: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$640$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        layers: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$sound$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                57,
                52,
                74,
                1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$earbud$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                41,
                25,
                19,
                2.1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$speaker$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                72,
                77,
                25,
                1.6
            ]
        ]
    },
    {
        word: "TABLE",
        name: "Restaurants",
        category: "Restaurants",
        description: "Golden dosa, coconut chutney and curry leaves on a terracotta plate.",
        colour: "#9d3421",
        light: "#ffc5a2",
        gradient: [
            "#d4552a",
            "#4d1206"
        ],
        thumb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        small: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$640$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        layers: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$table$2d$1280$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                59,
                56,
                74,
                1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$chutney$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                70,
                24,
                23,
                1.8
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$left$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                40,
                27,
                11,
                2.4
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$leaf$2d$right$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                43,
                82,
                12,
                1.7,
                2
            ]
        ]
    },
    {
        word: "LOOM",
        name: "Textiles",
        category: "Textiles & Apparel",
        description: "Emerald Coimbatore cotton, gold selvedge and a woven handbag with a silk scarf.",
        colour: "#075641",
        light: "#b4e4ce",
        gradient: [
            "#14806a",
            "#032019"
        ],
        thumb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$loom$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        layers: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$loom$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                59,
                52,
                74,
                1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$spool$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                71,
                76,
                28,
                1.8
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$bag$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                71,
                23,
                21,
                0.6,
                3
            ]
        ]
    },
    {
        word: "APPLE",
        name: "Groceries",
        category: "Groceries",
        description: "Fresh red apple with dewdrops and green leaves.",
        colour: "#616413",
        light: "#e3ec96",
        gradient: [
            "#87942b",
            "#202b04"
        ],
        thumb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        layers: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                57,
                52,
                69,
                1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                41,
                30,
                18,
                1.8,
                1,
                -24
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$apple$2d$leaf$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                72,
                73,
                25,
                2.1,
                0,
                135
            ]
        ]
    },
    {
        word: "GIFT",
        name: "Gifts",
        category: "Gifts",
        description: "Ruby gift box tied with a champagne gold satin bow.",
        colour: "#92224b",
        light: "#ffc5d5",
        gradient: [
            "#bf3865",
            "#420727"
        ],
        thumb: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$gift$2d$thumb$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
        layers: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$gift$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                57,
                52,
                65,
                1
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                41,
                26,
                21,
                0.7,
                2,
                -39
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$src$2f$assets$2f$window$2f$ribbon$2e$webp__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                71,
                77,
                30,
                1.9,
                0,
                -28
            ]
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/stories.ts [client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "stories",
    ()=>stories
]);
const stories = [
    {
        index: 0,
        tag: "01   /   Marketplace",
        title: "About Market Place",
        description: "Explore a directory of fictional businesses across India. Try searching for cotton fabric in Coimbatore, then check the supplier’s price per metre and minimum order.",
        features: [
            {
                icon: "badge-check",
                title: "Vendor checks (planned)",
                description: "A future version could check business documents before publishing a listing. This demo does not verify vendors."
            },
            {
                icon: "search",
                title: "Local search",
                description: "Choose a city and enter a product or service. Narrow the results by category or locality."
            },
            {
                icon: "phone",
                title: "Direct contact (planned)",
                description: "Future listings could let buyers contact vendors. Demo enquiries stay on this device."
            },
            {
                icon: "chart-no-axes-combined",
                title: "Analytics (planned)",
                description: "Vendors could see how many people viewed a listing or asked about a product."
            }
        ]
    },
    {
        index: 1,
        tag: "02   /   Vendors",
        title: "About Vendors",
        description: "See how a shop, manufacturer or service provider could present its work. The sample profiles show what each business offers, where it operates and when it opens.",
        features: [
            {
                icon: "shield-check",
                title: "Business identity",
                description: "Each demo profile shows a fictional name, business type and location. Identity checks are a proposed feature."
            },
            {
                icon: "users",
                title: "Buyer enquiries",
                description: "Try a sample request with an order quantity or preferred date. No vendor receives it."
            },
            {
                icon: "eye",
                title: "Business visibility",
                description: "Product names and categories help buyers find a business even when they don’t know its name."
            },
            {
                icon: "settings",
                title: "Vendor tools (planned)",
                description: "A future dashboard could let vendors update listings and respond to enquiries."
            }
        ]
    },
    {
        index: 2,
        tag: "03   /   Customers",
        title: "About Customer",
        description: "Save businesses to a shortlist and compare up to three at a time. Use the sample prices, order sizes and opening hours to see which offer fits your needs.",
        features: [
            {
                icon: "store",
                title: "Business profiles",
                description: "Explore sample products, services and opening hours for each fictional business."
            },
            {
                icon: "messages-square",
                title: "Demo enquiries",
                description: "Practise writing a request without contacting a supplier. Leave out personal details."
            },
            {
                icon: "list-filter",
                title: "Search filters",
                description: "Filter by price, minimum order or delivery to narrow your shortlist."
            },
            {
                icon: "handshake",
                title: "Compare offers",
                description: "Check the unit next to each price and compare minimum quantities side by side."
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/utils/storage.ts [client] (ecmascript)",((__turbopack_context__) => {


/** Browser-local demo storage; never sends user input to a server. */ __turbopack_context__.s([
    "ENQUIRIES_KEY",
    ()=>ENQUIRIES_KEY,
    "MAX_QUANTITY_LENGTH",
    ()=>MAX_QUANTITY_LENGTH,
    "MAX_RECENT_SEARCHES",
    ()=>MAX_RECENT_SEARCHES,
    "MAX_REQUIREMENT_LENGTH",
    ()=>MAX_REQUIREMENT_LENGTH,
    "RECENT_SEARCHES_KEY",
    ()=>RECENT_SEARCHES_KEY,
    "SAVED_KEY",
    ()=>SAVED_KEY,
    "clearRecentSearches",
    ()=>clearRecentSearches,
    "readRecentSearches",
    ()=>readRecentSearches,
    "readSavedIds",
    ()=>readSavedIds,
    "recordRecentSearch",
    ()=>recordRecentSearch,
    "saveDemoEnquiry",
    ()=>saveDemoEnquiry,
    "validateEnquiry",
    ()=>validateEnquiry,
    "writeSavedIds",
    ()=>writeSavedIds
]);
const SAVED_KEY = "zone-marketplace-saved";
const ENQUIRIES_KEY = "zone-marketplace-enquiries";
const RECENT_SEARCHES_KEY = "zone-marketplace-recent-searches";
const MAX_REQUIREMENT_LENGTH = 500;
const MAX_QUANTITY_LENGTH = 80;
const MAX_RECENT_SEARCHES = 6;
function readSavedIds(store, validIds) {
    const valid = new Set(validIds);
    let raw;
    try {
        raw = store.getItem(SAVED_KEY);
    } catch  {
        return {
            ids: [],
            available: false
        };
    }
    try {
        const value = JSON.parse(raw ?? "[]");
        const ids = Array.isArray(value) ? [
            ...new Set(value.filter((id)=>typeof id === "string" && valid.has(id)))
        ] : [];
        return {
            ids,
            available: true
        };
    } catch  {
        return {
            ids: [],
            available: true
        };
    }
}
function writeSavedIds(store, ids) {
    try {
        store.setItem(SAVED_KEY, JSON.stringify([
            ...new Set(ids)
        ]));
        return true;
    } catch  {
        return false;
    }
}
function readRecentSearches(store) {
    let raw;
    try {
        raw = store.getItem(RECENT_SEARCHES_KEY);
    } catch  {
        return [];
    }
    try {
        const value = JSON.parse(raw ?? "[]");
        if (!Array.isArray(value)) return [];
        const seen = new Set();
        const out = [];
        for (const item of value){
            if (typeof item !== "string") continue;
            const clean = item.trim().replace(/\s+/gu, " ").slice(0, 120);
            const key = clean.toLowerCase();
            if (!clean || seen.has(key)) continue;
            seen.add(key);
            out.push(clean);
            if (out.length >= MAX_RECENT_SEARCHES) break;
        }
        return out;
    } catch  {
        return [];
    }
}
function recordRecentSearch(store, query) {
    const clean = query.trim().replace(/\s+/gu, " ").slice(0, 120);
    const previous = readRecentSearches(store);
    if (!clean) return previous;
    const next = [
        clean,
        ...previous.filter((item)=>item.toLowerCase() !== clean.toLowerCase())
    ].slice(0, MAX_RECENT_SEARCHES);
    try {
        store.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch  {}
    return next;
}
function clearRecentSearches(store) {
    try {
        store.setItem(RECENT_SEARCHES_KEY, JSON.stringify([]));
        return true;
    } catch  {
        return false;
    }
}
function isEnquiry(value) {
    if (typeof value !== "object" || value === null) return false;
    const record = value;
    return typeof record.id === "string" && typeof record.listingId === "string" && typeof record.message === "string" && typeof record.quantity === "string" && typeof record.createdAt === "string";
}
function validateEnquiry(message, quantity) {
    return Boolean(message.trim()) && message.length <= MAX_REQUIREMENT_LENGTH && quantity.length <= MAX_QUANTITY_LENGTH;
}
function saveDemoEnquiry(store, listingId, message, quantity, id, createdAt) {
    if (!listingId || !id || !validateEnquiry(message, quantity)) return {
        ok: false,
        error: "invalid"
    };
    let raw;
    try {
        raw = store.getItem(ENQUIRIES_KEY);
    } catch  {
        return {
            ok: false,
            error: "unavailable"
        };
    }
    let previous;
    try {
        previous = JSON.parse(raw ?? "[]");
    } catch  {
        return {
            ok: false,
            error: "corrupt"
        };
    }
    if (!Array.isArray(previous) || !previous.every(isEnquiry)) return {
        ok: false,
        error: "corrupt"
    };
    // Idempotent for repeat submissions of the same record reference.
    const existing = previous.find((record)=>record.id === id);
    if (existing) return existing.listingId === listingId && existing.message === message.trim() && existing.quantity === quantity.trim() ? {
        ok: true,
        record: existing
    } : {
        ok: false,
        error: "invalid"
    };
    const record = {
        id,
        listingId,
        message: message.trim(),
        quantity: quantity.trim(),
        createdAt
    };
    try {
        store.setItem(ENQUIRIES_KEY, JSON.stringify([
            ...previous,
            record
        ]));
    } catch  {
        return {
            ok: false,
            error: "unavailable"
        };
    }
    return {
        ok: true,
        record
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/src/App.tsx [client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/App.tsx [client] (ecmascript)"));
}),"[project]/src/assets/scene0.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/scene0.1h36p7bg63r5m.png");}),"[project]/src/assets/scene1.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/scene1.1r-w9krhyd5fo.png");}),"[project]/src/assets/scene2.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/scene2.1m80xkyjv25ha.png");}),"[project]/src/assets/thumbnails/automobiles.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/automobiles.1hlv0ar-d8x37.jpg");}),"[project]/src/assets/thumbnails/business-services.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/business-services.3jebwza2bh5k4.jpg");}),"[project]/src/assets/thumbnails/construction.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/construction.1x8vg3jg5jog8.jpg");}),"[project]/src/assets/thumbnails/groceries.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/groceries.0l-j9nxbbxqxg.jpg");}),"[project]/src/assets/thumbnails/healthcare.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/healthcare.3_v4botg0oj8d.jpg");}),"[project]/src/assets/thumbnails/salons.jpg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/salons.3_2ddzbvou8vh.jpg");}),"[project]/src/assets/window/apple-leaf.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/apple-leaf.3w8peh-s1gu6d.webp");}),"[project]/src/assets/window/apple-thumb.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/apple-thumb.176kws7vbx624.webp");}),"[project]/src/assets/window/apple.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/apple.42l4r97jpscdb.webp");}),"[project]/src/assets/window/bag.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/bag.3hoyp5p1ldk3g.webp");}),"[project]/src/assets/window/chutney.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/chutney.2rhpd1jb0hwfp.webp");}),"[project]/src/assets/window/earbud.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/earbud.1f8oni9a1a4gg.webp");}),"[project]/src/assets/window/gift-thumb.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/gift-thumb.0jwwgpj7kb3lq.webp");}),"[project]/src/assets/window/gift.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/gift.3o3wx4k91xfdc.webp");}),"[project]/src/assets/window/leaf-left.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/leaf-left.1tygejw9ps-i-.webp");}),"[project]/src/assets/window/leaf-right.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/leaf-right.39sxjmzw1pjqk.webp");}),"[project]/src/assets/window/loom-thumb.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/loom-thumb.3fyd2-qd_t6fu.webp");}),"[project]/src/assets/window/loom.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/loom.3x8fr806ltmbp.webp");}),"[project]/src/assets/window/ribbon.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/ribbon.2x11bicmf-j4d.webp");}),"[project]/src/assets/window/sound-1280-thumb.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/sound-1280-thumb.2ig966ngh1y7y.webp");}),"[project]/src/assets/window/speaker.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/speaker.17m95-xghhksw.webp");}),"[project]/src/assets/window/spool.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/spool.009jui-vdmnkg.webp");}),"[project]/src/assets/window/table-1280-thumb.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/table-1280-thumb.1y-_p9n_gp-q6.webp");}),"[project]/src/assets/window/table-1280.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/table-1280.18uw_3i7h3qqq.webp");}),"[project]/src/assets/window/table-640.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/table-640.1lgjeq2y1s9fy.webp");}),"[project]/src/assets/zonecoin.webp (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/zonecoin.0qyv6tb4nagfc.webp");})]);

//# sourceMappingURL=src_0x73j_2hnjikm._.js.map