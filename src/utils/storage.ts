/** Browser-local demo storage; never sends user input to a server. */
export const SAVED_KEY = "zone-marketplace-saved";
export const ENQUIRIES_KEY = "zone-marketplace-enquiries";
export const RECENT_SEARCHES_KEY = "zone-marketplace-recent-searches";
export const MAX_REQUIREMENT_LENGTH = 500;
export const MAX_QUANTITY_LENGTH = 80;
export const MAX_RECENT_SEARCHES = 6;

type Store = Pick<Storage, "getItem" | "setItem">;
export type SavedState = { ids: string[]; available: boolean };

export function readSavedIds(store: Store, validIds: Iterable<string>): SavedState {
  const valid = new Set(validIds);
  let raw: string | null;
  try { raw = store.getItem(SAVED_KEY); } catch { return { ids: [], available: false }; }
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    const ids = Array.isArray(value)
      ? [...new Set(value.filter((id): id is string => typeof id === "string" && valid.has(id)))]
      : [];
    return { ids, available: true };
  } catch { return { ids: [], available: true }; }
}

export function writeSavedIds(store: Store, ids: string[]): boolean {
  try { store.setItem(SAVED_KEY, JSON.stringify([...new Set(ids)])); return true; }
  catch { return false; }
}

export function readRecentSearches(store: Store): string[] {
  let raw: string | null;
  try { raw = store.getItem(RECENT_SEARCHES_KEY); } catch { return []; }
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of value) {
      if (typeof item !== "string") continue;
      const clean = item.trim().replace(/\s+/gu, " ").slice(0, 120);
      const key = clean.toLowerCase();
      if (!clean || seen.has(key)) continue;
      seen.add(key);
      out.push(clean);
      if (out.length >= MAX_RECENT_SEARCHES) break;
    }
    return out;
  } catch { return []; }
}

export function recordRecentSearch(store: Store, query: string): string[] {
  const clean = query.trim().replace(/\s+/gu, " ").slice(0, 120);
  const previous = readRecentSearches(store);
  if (!clean) return previous;
  const next = [
    clean,
    ...previous.filter(item => item.toLowerCase() !== clean.toLowerCase()),
  ].slice(0, MAX_RECENT_SEARCHES);
  try { store.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next)); }
  catch { /* ignore blocked storage */ }
  return next;
}

export function clearRecentSearches(store: Store): boolean {
  try { store.setItem(RECENT_SEARCHES_KEY, JSON.stringify([])); return true; }
  catch { return false; }
}

export type DemoEnquiry = { id: string; listingId: string; message: string; quantity: string; preferredDate?: string; createdAt: string };
export type EnquiryResult = { ok: true; record: DemoEnquiry } | { ok: false; error: "invalid" | "corrupt" | "unavailable" };
function isEnquiry(value: unknown): value is DemoEnquiry {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Partial<DemoEnquiry>;
  return typeof record.id === "string" && typeof record.listingId === "string" &&
    typeof record.message === "string" && typeof record.quantity === "string" &&
    (record.preferredDate === undefined || typeof record.preferredDate === "string") &&
    typeof record.createdAt === "string";
}
export function validateEnquiry(message: string, quantity: string): boolean {
  return Boolean(message.trim()) && message.length <= MAX_REQUIREMENT_LENGTH && quantity.length <= MAX_QUANTITY_LENGTH;
}
export function saveDemoEnquiry(store: Store, listingId: string, message: string, quantity: string, id: string, createdAt: string, preferredDate?: string): EnquiryResult {
  if (preferredDate) {
    const date = new Date(preferredDate);
    const submitted = new Date(createdAt);
    if (!Number.isFinite(date.getTime()) || !Number.isFinite(submitted.getTime()) ||
        date.toISOString().slice(0, 10) !== preferredDate || preferredDate < indiaDate(submitted)) {
      return { ok: false, error: "invalid" };
    }
  }
  if (!listingId || !id || !validateEnquiry(message, quantity)) return { ok: false, error: "invalid" };
  let raw: string | null;
  try { raw = store.getItem(ENQUIRIES_KEY); } catch { return { ok: false, error: "unavailable" }; }
  let previous: unknown;
  try { previous = JSON.parse(raw ?? "[]"); } catch { return { ok: false, error: "corrupt" }; }
  if (!Array.isArray(previous) || !previous.every(isEnquiry)) return { ok: false, error: "corrupt" };
  // Idempotent for repeat submissions of the same record reference.
  const existing = previous.find(record => record.id === id);
  if (existing) return existing.listingId === listingId && existing.message === message.trim() && existing.quantity === quantity.trim() && existing.preferredDate === preferredDate
    ? { ok: true, record: existing } : { ok: false, error: "invalid" };
  const record = { id, listingId, message: message.trim(), quantity: quantity.trim(), ...(preferredDate ? { preferredDate } : {}), createdAt };
  try { store.setItem(ENQUIRIES_KEY, JSON.stringify([...previous, record])); }
  catch { return { ok: false, error: "unavailable" }; }
  return { ok: true, record };
}

export function readDemoEnquiries(store: Pick<Storage, "getItem">): DemoEnquiry[] | null {
  try {
    const rows: unknown = JSON.parse(store.getItem(ENQUIRIES_KEY) ?? "[]");
    return Array.isArray(rows) && rows.every(isEnquiry) ? rows.reverse() : null;
  } catch {
    return null;
  }
}

export function indiaDate(now: Date) {
  return new Date(now.getTime() + 330 * 60 * 1000).toISOString().slice(0, 10);
}

// Read again before deleting so a record just added in another tab is retained.
export function deleteDemoEnquiry(store: Store, id: string): DemoEnquiry[] | null {
  const rows = readDemoEnquiries(store);
  if (!rows || !id) return null;
  const remaining = rows.filter(row => row.id !== id);
  if (remaining.length === rows.length) return rows;
  try {
    store.setItem(ENQUIRIES_KEY, JSON.stringify([...remaining].reverse()));
    return remaining;
  } catch {
    return null;
  }
}
