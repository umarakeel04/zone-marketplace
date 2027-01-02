import {
  availabilityLabels, businessTypes, cities, directoryCategories, initialFilters, listings,
  priceUnits, tidyQuery, type Filters, type Listing,
} from "../data/marketplace";

export function businessSlug(listing: Listing) {
  return listing.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export function businessPath(listing: Listing) {
  return `/business/${businessSlug(listing)}/`;
}

export function businessFromUrl(url: URL) {
  const slug = url.pathname.split("/")[2];
  return url.pathname.startsWith("/business/")
    ? listings.find(l => businessSlug(l) === slug)?.id ?? null
    : url.searchParams.get("business");
}

export function readFilters(params: URLSearchParams): Filters {
  const filters = { ...initialFilters };
  const value = (name: string) => params.get(name) ?? "";
  filters.query = tidyQuery(value("q"));
  const city = cities.find(c => c.name === value("city"));
  filters.city = city?.name ?? "";
  filters.locality = city?.areas.find(area => area === value("locality")) ?? "";
  filters.category = directoryCategories.find(c => c.name === value("category"))?.name ?? "";
  filters.type = businessTypes.find(t => t === value("type")) ?? "";
  filters.priceUnit = priceUnits.find(unit => unit === value("priceUnit")) ?? "";
  const availability = value("availability");
  if (Object.hasOwn(availabilityLabels, availability)) filters.availability = availability as Filters["availability"];
  for (const key of ["savedOnly", "minRating", "openNow", "deliveryOnly"] as const) {
    filters[key] = value(key) === "1";
  }
  for (const key of ["minPrice", "maxPrice", "maxMoq", "maxDistance"] as const) {
    if (/^\d{1,12}(\.\d+)?$/.test(value(key))) filters[key] = value(key);
  }
  const sort = value("sort");
  if (["name", "rating", "reviews", "price_asc", "price_desc"].includes(sort)) {
    filters.sort = sort as Filters["sort"];
  }
  return filters;
}

export function directoryUrl(filters: Filters, hash?: string) {
  const url = new URL(location.href);
  if (url.pathname.startsWith("/business/")) url.pathname = "/";
  url.searchParams.delete("business");
  url.searchParams.delete("section");
  for (const key of Object.keys(initialFilters) as (keyof Filters)[]) {
    const name = key === "query" ? "q" : key;
    const value = filters[key];
    if (value === initialFilters[key]) url.searchParams.delete(name);
    else url.searchParams.set(name, value === true ? "1" : String(value));
  }
  if (hash !== undefined) url.hash = hash;
  return url;
}
