import { expect, test, type Page } from "@playwright/test";

async function openFilters(page: Page) {
  await page.getByRole("button", { name: "Filters", exact: true }).click();
}

test("UI-01: category and keyword search with city, locality and business type", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ZONE Marketplace", exact: true })).toBeVisible();
  await expect(page.getByRole("group", { name: "Preview a category" }).getByRole("button")).toHaveCount(5);
  await expect(page.getByRole("heading", { name: "About Marketplace" })).toBeVisible();
  await page.locator(".about-topics a").nth(1).click();
  await expect(page.getByRole("heading", { name: "About Vendors" })).toBeVisible();
  await page.locator(".about-topics a").nth(2).click();
  await expect(page.getByRole("heading", { name: "About Customers" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ZONE Coins", exact: true })).toBeVisible();
  await expect(page.locator(".jump")).toHaveCount(0);
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Customers", exact: true })).toHaveAttribute("href", "#2");
  await page.keyboard.press("Escape");
  await expect(page.locator(".category-tile")).toHaveCount(14);
  await expect(page.getByRole("navigation", { name: "Main navigation" }).locator('a[href^="https:"]')).toHaveCount(0);
  await page.getByLabel("Search city").selectOption("Coimbatore");
  await page.getByRole("combobox", { name: "Search marketplace" }).fill("laptops");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("1 business");
  await expect(page.locator(".listing-card[data-city='Coimbatore']")).toHaveCount(1);
  await openFilters(page);
  await page.getByLabel("Business type").selectOption("Retailer");
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await page.getByLabel("Locality").selectOption("Peelamedu");
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  const tile = page.locator(".category-tile").filter({ hasText: "Industrial Supplies" });
  await tile.focus();
  await tile.click();
  await expect(page.getByRole("status")).toContainText("2 businesses");
  expect(errors).toEqual([]);
});

test("UI-02: saved listing persists and redirects to detail page for demo enquiry", async ({ page }) => {
  await page.goto("/zonemarketplace/");
  const first = page.locator(".listing-card").first();
  await first.getByRole("button", { name: /^Save / }).click();
  await page.locator(".saved-nav").click();
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await page.reload();
  await page.locator(".saved-nav").click();
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await page.locator(".listing-card").first().getByRole("button", { name: "Enquire", exact: true }).click();
  await expect(page).toHaveURL(/\/business\//);
  const enquiryRegion = page.getByRole("region", { name: "Demo enquiry" });
  await expect(enquiryRegion).toBeVisible();
  await enquiryRegion.getByLabel("Requirement").fill("10 sample packs");
  await enquiryRegion.getByRole("button", { name: "Save demo enquiry" }).click();
  await expect(enquiryRegion.getByRole("status")).toContainText("Demo enquiry saved");
  await expect(enquiryRegion.getByRole("status")).toContainText("no message has been sent");
  await page.getByRole("button", { name: "Back to marketplace" }).click();
  await expect(page).not.toHaveURL(/\/business\//);
  await page.locator(".listing-card").first().getByRole("button", { name: /^Remove saved/ }).click();
  await expect(page.getByRole("heading", { name: "No saved matches" })).toBeVisible();
});

test("UI-03: empty results, sorting, load more", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Load more listings" }).click();
  await expect(page.locator(".listing-card")).toHaveCount(18);
  await page.getByLabel("Sort listings").selectOption("rating");
  const ratings = await page.locator(".listing-rating > span:first-child").allTextContents();
  expect(ratings.map(Number)).toEqual(ratings.map(Number).sort((a, b) => b - a));
  await openFilters(page);
  await page.getByRole("searchbox", { name: "Filter keywords" }).fill("unmatchablexyz");
  await page.getByRole("button", { name: "Apply keyword filter" }).click();
  await expect(page.getByRole("heading", { name: "No matching listings" })).toBeVisible();
  await page.getByRole("button", { name: "Browse all businesses" }).click();
  await expect(page.getByRole("status")).toContainText("28 businesses");
});

test("UI-04: sticky header and anchored results", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const header = page.locator(".site-header");
  const progress = page.getByRole("progressbar", { name: "Page scroll progress" });
  await expect(progress).toHaveAttribute("aria-valuenow", "0");
  await expect(header).toHaveCSS("position", "sticky");
  await page.evaluate(() => {
    const el = document.scrollingElement!;
    window.scrollTo(0, (el.scrollHeight - el.clientHeight) / 2);
  });
  await expect(progress).toHaveAttribute("aria-valuenow", "50");
  expect((await header.boundingBox())!.y).toBeCloseTo(0, 0);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(progress).toHaveAttribute("aria-valuenow", "100");
  await expect(page.locator(".dock")).not.toBeInViewport();
  await page.getByRole("button", { name: "Toggle menu" }).click();
  await expect(page.locator(".dock")).toBeInViewport();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Categories" }).click();
  expect((await page.locator("#categories").boundingBox())!.y).toBeGreaterThanOrEqual((await header.boundingBox())!.height);
});

test("UI-05: mobile search and expandable filters without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle menu" }).click();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Listings" }).click();
  await expect(page.getByRole("button", { name: "Toggle menu" })).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByLabel("City", { exact: true }).selectOption("Chennai");
  await expect(page.getByRole("status")).toContainText("28 businesses");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("UI-06: whitespace, punctuation, mixed case and meaningful partial search", async ({ page }) => {
  await page.goto("/");
  const query = page.getByRole("combobox", { name: "Search marketplace" });
  const button = page.getByRole("button", { name: "Search", exact: true });
  await page.getByLabel("Search city").selectOption("Coimbatore");
  await query.fill("   ");
  await button.click();
  await expect(page.getByRole("status")).toHaveText("28 businesses");
  await query.fill("!!!");
  await button.click();
  await expect(page.getByRole("status")).toContainText("0 businesses");
  await expect(page.getByRole("heading", { name: "No matching listings" })).toBeVisible();
  await query.fill(" LAPTOPS and Accessories!  ");
  await button.click();
  await expect(page.getByRole("status")).toContainText("1 business");
  await expect(page.locator(".listing-name")).toHaveText("Pixelnest Electronics");
  await query.fill("lap");
  await button.click();
  await expect(page.getByRole("status")).toContainText("1 business");
});

test("UI-07: live filters sync, invalid locality cleared when city changes", async ({ page }) => {
  await page.goto("/");
  await openFilters(page);
  const city = page.getByLabel("City", { exact: true });
  await city.selectOption("Coimbatore");
  await page.getByLabel("Locality", { exact: true }).selectOption("Peelamedu");
  await expect(page.getByLabel("Search city")).toHaveValue("Coimbatore");
  await city.selectOption("Chennai");
  await expect(page.getByLabel("Locality", { exact: true })).toHaveValue("");
  await expect(page.getByLabel("Locality").locator('option[value="Peelamedu"]')).toHaveCount(0);
  await expect(page.getByLabel("Search city")).toHaveValue("Chennai");
  await expect(page.getByRole("status")).toHaveText("28 businesses");
  await page.getByRole("button", { name: "Remove city filter" }).click();
  await expect(page.getByLabel("Locality", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("28 businesses");
});

test("UI-08: reset clears unsubmitted keyword; removing sort resets recommended order", async ({ page }) => {
  await page.goto("/");
  await openFilters(page);
  const input = page.getByRole("searchbox", { name: "Filter keywords" });
  await input.fill("unsaved draft");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(input).toHaveValue("");
  await page.getByLabel("Sort listings").selectOption("reviews");
  await page.getByRole("button", { name: "Remove sort", exact: true }).click();
  await expect(page.getByLabel("Sort listings")).toHaveValue("recommended");
  await page.getByLabel("City", { exact: true }).selectOption("Delhi");
  await input.fill("  gift ");
  await page.getByRole("button", { name: "Apply keyword filter" }).click();
  await expect(input).toHaveValue("gift");
  await page.getByRole("button", { name: "Clear keyword filter" }).click();
  await expect(input).toHaveValue("");
  await expect(page.getByRole("status")).toHaveText("28 businesses");
  await page.getByRole("button", { name: "Clear all", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("28 businesses");
});

test("UI-09: load more ends at exact count and resets when filters change", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".listing-card");
  await expect(cards).toHaveCount(9);
  const load = page.getByRole("button", { name: "Load more listings" });
  for (const count of [18, 27, 28]) {
    await load.click();
    await expect(cards).toHaveCount(count);
  }
  await expect(load).toHaveCount(0);
  expect(new Set(await cards.locator(".listing-name").allTextContents()).size).toBe(28);
  await expect(cards.locator(".branch-picker option")).toHaveCount(168);
  await openFilters(page);
  await page.getByLabel("Category", { exact: true }).selectOption("Groceries");
  await expect(cards).toHaveCount(2);
  await expect(cards.locator(".branch-picker option")).toHaveCount(12);
  await expect(load).toHaveCount(0);
  await page.getByLabel("City", { exact: true }).selectOption("Coimbatore");
  await expect(page.locator(".listing-card")).toHaveCount(2);
  await expect(cards.locator(".branch-picker")).toHaveCount(0);
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.locator(".listing-card")).toHaveCount(9);
});

test("UI-10: compare needs two, supports three, blocks fourth, allows removal", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".listing-card");
  const checkbox = (i: number) => cards.nth(i).getByRole("checkbox", { name: /^Compare / });
  await cards.nth(0).getByRole("button", { name: "More", exact: true }).click();
  await checkbox(0).check();
  await expect(page.getByRole("button", { name: "Compare businesses", exact: true })).toBeDisabled();
  await cards.nth(1).getByRole("button", { name: "More", exact: true }).click();
  await checkbox(1).check();
  await cards.nth(2).getByRole("button", { name: "More", exact: true }).click();
  await checkbox(2).check();
  await expect(page.getByText("3 of 3 selected", { exact: true })).toBeVisible();
  await cards.nth(3).getByRole("button", { name: "More", exact: true }).click();
  await expect(checkbox(3)).toBeDisabled();
  await page.getByRole("button", { name: "Compare businesses", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Compare businesses" });
  for (const name of ["Delivery", "Availability", "Typical response"]) {
    await expect(dialog.getByRole("rowheader", { name })).toBeVisible();
  }
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("columnheader")).toHaveCount(4);
  await expect(dialog.getByRole("rowheader", { name: "Indicative price" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await checkbox(0).uncheck();
  await expect(checkbox(3)).toBeEnabled();
  await checkbox(3).check();
  await page.getByRole("button", { name: "Clear comparison" }).click();
  await expect(page.getByRole("button", { name: "Compare businesses", exact: true })).toHaveCount(0);
  await expect(page.locator(".compare-check input:checked")).toHaveCount(0);
});

test("UI-11: comparison survives filters and preserves business identity", async ({ page }) => {
  await page.goto("/");
  await openFilters(page);
  await page.getByLabel("Category", { exact: true }).selectOption("Groceries");
  await page.locator(".listing-card").first().getByRole("button", { name: "More", exact: true }).click();
  await page.locator(".listing-card").first().getByRole("checkbox", { name: /^Compare / }).check();
  await page.getByLabel("Category", { exact: true }).selectOption("Electronics");
  await page.locator(".listing-card").first().getByRole("button", { name: "More", exact: true }).click();
  await page.locator(".listing-card").first().getByRole("checkbox", { name: /^Compare / }).check();
  await page.getByRole("button", { name: "Compare businesses", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Compare businesses" });
  await expect(dialog.getByRole("columnheader", { name: /Greenbasket|Harvestlane/ })).toBeVisible();
  await expect(dialog.getByRole("columnheader", { name: /Pixelnest|Circuitbay/ })).toBeVisible();
});

test("UI-12: bookmark corrupted data recovers and duplicate IDs count once", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("zone-marketplace-saved", '["demo-0-0-0","demo-0-0-0","unknown",42]'));
  await page.goto("/");
  await expect(page.locator(".saved-nav b")).toHaveText("1");
  await page.locator(".saved-nav").click();
  await expect(page.locator(".listing-card")).toHaveCount(1);
});

test("UI-13: unavailable storage shows session-only bookmark warning", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    });
  });
  await page.goto("/");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Browser storage is unavailable");
  await page.locator(".listing-card").first().locator(".save-button").click();
  await expect(page.locator(".saved-nav b")).toHaveText("1");
});

test("UI-14: enquiry validates blank, whitespace and exact max length; no double record", async ({ page }) => {
  await page.goto("/");
  await page.locator(".listing-card").first().getByRole("button", { name: "Enquire", exact: true }).click();
  const panel = page.getByRole("region", { name: "Demo enquiry" });
  const req = panel.getByLabel("Requirement");
  const submit = panel.getByRole("button", { name: "Save demo enquiry" });
  await expect(submit).toBeDisabled();
  await req.fill("   ");
  await expect(submit).toBeDisabled();
  await req.fill("a".repeat(500));
  await req.press("End");
  await req.press("b");
  await expect(req).toHaveValue("a".repeat(500));
  await expect(panel.getByText("500/500")).toBeVisible();
  await submit.click();
  await expect(panel.getByRole("status")).toContainText("Demo enquiry saved");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("zone-marketplace-enquiries") || "[]").length)).toBe(1);
});

test("UI-15: corrupted enquiry storage shows error and preserves existing data", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("zone-marketplace-enquiries", "not-json"));
  await page.goto("/");
  await page.locator(".listing-card").first().getByRole("button", { name: "Enquire", exact: true }).click();
  const panel = page.getByRole("region", { name: "Demo enquiry" });
  await panel.getByLabel("Requirement").fill("Sample");
  await panel.getByRole("button", { name: "Save demo enquiry" }).click();
  await expect(panel.getByRole("alert")).toContainText("Existing demo enquiries are invalid");
  await expect(panel.getByRole("status")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("zone-marketplace-enquiries"))).toBe("not-json");
});

test("UI-16: mobile comparison table scrolls inside viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (let i = 0; i < 3; i++) {
    const card = page.locator(".listing-card").nth(i);
    await card.getByRole("button", { name: "More", exact: true }).click();
    await card.getByRole("checkbox", { name: /^Compare / }).check();
  }
  await page.getByRole("button", { name: "Compare businesses", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Compare businesses" });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.getBoundingClientRect().width)).toBeLessThanOrEqual(390);
  const region = dialog.getByRole("region", { name: "Comparison table" });
  expect(await region.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await dialog.getByRole("button", { name: "Close comparison" }).click();
  await expect(dialog).toHaveCount(0);
});

test("UI-17: 120 characters are enforced in both search inputs", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("combobox", { name: "Search marketplace" });
  await openFilters(page);
  const filters = page.getByRole("searchbox", { name: "Filter keywords" });
  await expect(hero).toHaveAttribute("maxlength", "120");
  await expect(filters).toHaveAttribute("maxlength", "120");
  await hero.fill("x".repeat(120));
  await hero.press("End");
  await hero.press("y");
  await expect(hero).toHaveValue("x".repeat(120));
  await filters.fill("x".repeat(120));
  await filters.press("End");
  await filters.press("y");
  await expect(filters).toHaveValue("x".repeat(120));
});

test("UI-18: find matching businesses and prefill a direct demo enquiry on detail page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Have a specific requirement/ }).click();
  const panel = page.locator("#requirements");
  const find = panel.getByRole("button", { name: "Find matching businesses" });
  await expect(find).toBeEnabled();
  await find.click();
  await expect(panel.getByLabel("Product or service")).toBeFocused();
  await panel.getByLabel("Product or service").fill("laptops");
  await panel.getByLabel("Preferred city").selectOption("Coimbatore");
  await panel.getByLabel("Preferred category").selectOption("Electronics");
  await panel.getByLabel(/Quantity/).fill("10 units");
  const date = panel.getByLabel(/Preferred date/);
  await date.fill("2020-01-01");
  await expect(find).toBeDisabled();
  await expect(panel.getByRole("alert")).toContainText("future date");
  await date.fill("2099-06-12");
  await find.click();
  await expect(panel.getByRole("heading", { name: "1 matching business" })).toBeVisible();
  await expect(panel.getByRole("button", { name: "Pixelnest Electronics" })).toBeVisible();
  await panel.getByRole("button", { name: "Prepare enquiry" }).click();
  await expect(page).toHaveURL(/\/business\//);
  const enquiry = page.getByRole("region", { name: "Demo enquiry" });
  await expect(enquiry.getByLabel("Requirement")).toHaveValue("laptops");
  await expect(enquiry.getByLabel(/Order quantity/)).toHaveValue("10 units");
  await expect(enquiry.getByLabel(/Expected date/)).toHaveValue("2099-06-12");
  await enquiry.getByRole("button", { name: "Save demo enquiry" }).click();
  await expect(enquiry.getByRole("status")).toContainText("no message has been sent");
});

test("UI-19: requirement empty state, MOQ fit badge, edit invalidates old results, clear resets", async ({ page }) => {
  await page.goto("/");
  const panel = page.locator("#requirements");
  const field = panel.getByLabel("Product or service");
  await field.fill("   ");
  await panel.getByRole("button", { name: "Find matching businesses" }).click();
  await expect(field).toBeFocused();
  await expect(panel.locator(".requirement-results")).toHaveCount(0);
  await field.fill("!!!");
  await panel.getByRole("button", { name: "Find matching businesses" }).click();
  await expect(panel.getByRole("heading", { name: "No matching businesses" })).toBeVisible();
  await field.fill("rice");
  await panel.getByLabel(/Quantity/).fill("5 kg");
  await expect(panel.getByRole("heading", { name: "No matching businesses" })).toHaveCount(0);
  await panel.getByRole("button", { name: "Find matching businesses" }).click();
  await expect(panel.locator(".requirement-match")).toHaveCount(2);
  await panel.getByRole("checkbox", { name: /MOQ fits my quantity/ }).check();
  await expect(panel.getByRole("heading", { name: "1 matching business" })).toBeVisible();
  await expect(panel.locator(".requirement-match")).toHaveCount(1);
  await expect(panel.locator(".match-title-link")).toHaveText("Greenbasket Market");
  await panel.getByRole("checkbox", { name: /MOQ fits my quantity/ }).uncheck();
  await field.fill("services");
  await panel.getByRole("button", { name: "Find matching businesses" }).click();
  await panel.getByRole("button", { name: "View all matches" }).click();
  await expect(page.locator("#listings .result-count")).toContainText("businesses for “services”");
  await page.locator(".listing-card").first().getByRole("button", { name: "Enquire", exact: true }).click();
  await expect(page.getByRole("region", { name: "Demo enquiry" }).getByLabel("Requirement")).toHaveValue("services");
  await expect(page.getByRole("region", { name: "Demo enquiry" }).getByLabel(/Order quantity/)).toHaveValue("5 kg");
  await page.getByRole("button", { name: "Back to marketplace" }).click();
  await panel.getByRole("button", { name: "Clear requirement" }).click();
  await expect(field).toHaveValue("");
  await expect(panel.locator(".requirement-match")).toHaveCount(0);
});

test("UI-20: sample open-now quick filter and sidebar stay synced and combine with city", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-20T20:30:00Z"));
  await page.goto("/");
  await openFilters(page);
  await page.getByLabel("City", { exact: true }).selectOption("Coimbatore");
  await page.getByRole("button", { name: "Open now · sample" }).click();
  await expect(page.getByRole("checkbox", { name: "Open now (sample hours)" })).toBeChecked();
  await expect(page.locator(".listing-card")).toHaveCount(2);
  await expect(page.locator(".listing-card[data-category='Hotels']")).toHaveCount(2);
  await page.locator(".listing-card").first().locator(".listing-name").click();
  await expect(page.getByText("24 hours · daily")).toBeVisible();
  await page.getByRole("button", { name: "Back to marketplace" }).click();
  await page.getByRole("button", { name: "Remove open now filter" }).click();
  await expect(page.locator("#listings .result-count")).toHaveText("28 businesses");
  await expect(page.getByRole("button", { name: "Filters", exact: true })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("checkbox", { name: "Open now (sample hours)" })).not.toBeChecked();
});

test("UI-21: requirement finder mobile layout, inputs and matches fit viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const panel = page.locator("#requirements");
  await panel.getByLabel("Product or service").fill("rice");
  await panel.getByRole("button", { name: "Find matching businesses" }).click();
  await expect(panel.locator(".requirement-match")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("UI-22: redesigned cards redirect to full shareable business details page with gallery and reviews", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".listing-card");
  await expect(cards).toHaveCount(9);
  await expect(cards.locator(".vendor-logo")).toHaveCount(0);
  await expect(cards.locator(".branch-save")).toHaveCount(9);
  await expect(cards.locator(".branch-offer")).toHaveCount(9);
  await expect(cards.locator(".branch-price")).toHaveCount(9);
  await expect(cards.locator(".branch-kind")).toHaveCount(9);
  await expect(cards.locator(".branch-place")).toHaveCount(9);
  await expect(cards.locator(".verified-badge")).toHaveCount(0);
  await cards.first().locator(".card-media-link").click();
  await expect(page).toHaveURL(/\/business\//);
  await expect(page.getByRole("heading", { name: "Business overview" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Products & services" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Location & operating hours" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sample customer feedback" })).toBeVisible();
  await expect(page.locator(".gallery-counter")).toHaveText("1 / 4");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator(".gallery-counter")).toHaveText("2 / 4");
  await expect(page.locator(".verified-badge")).toHaveCount(0);
  const url = page.url();
  await page.goto(url);
  await expect(page.getByRole("heading", { name: "Business overview" })).toBeVisible();
});

test("UI-23: hero autocomplete suggestions, recent searches and Browse Categories button", async ({ page }) => {
  await page.goto("/");
  const searchbox = page.getByRole("combobox", { name: "Search marketplace" });
  await searchbox.focus();
  await expect(page.getByText("Popular product searches")).toBeVisible();
  await searchbox.fill("laptop");
  const listbox = page.getByRole("listbox", { name: "Search suggestions" });
  await expect(listbox).toBeVisible();
  await expect(listbox.getByRole("option", { name: /Laptops/ }).first()).toBeVisible();
  await expect(listbox.getByRole("option", { name: /Electronics wholesalers/ })).toBeVisible();
  await listbox.getByRole("option", { name: /^Laptops\b/ }).click();
  await expect(page.locator("#listings .result-count")).toContainText("1 business");
  await page.reload();
  await expect(searchbox).toHaveValue("Laptops");
  await searchbox.fill("");
  await expect(page.getByText("Recent searches")).toBeVisible();
  await expect(page.locator(".search-chip.is-recent").first()).toContainText("Laptops");
  await expect(page.getByRole("button", { name: "Browse Categories" })).toBeVisible();
});

test("UI-24: ZONE Coins shows one coin and links to a working close-up", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "ZONE Coins", exact: true }).click();
  const rewards = page.locator(".rewards");
  await expect(rewards).toBeInViewport();
  await expect(rewards.locator(".coin img")).toHaveCount(1);
  await expect(rewards.locator(".coin img")).toBeVisible();
  await expect(rewards.locator("video")).toHaveCount(0);
  await expect(page.locator("#go-local, #featured, .featured-section, .go-local")).toHaveCount(0);
  await expect(page.locator('a[href="#go-local"], a[href="#featured"]')).toHaveCount(0);
  await expect(page.locator("#local-picks")).toHaveCount(0);
  await expect(page.locator("#listings .listing-card")).toHaveCount(9);
  await rewards.getByRole("button", { name: "Enlarge ZONE Coin" }).click();
  const dialog = page.getByRole("dialog", { name: "ZONE Coin close-up" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close preview" }).click();
  await expect(dialog).toBeHidden();
});

test("UI-25: structured filters, price sort and unknown business URL fallback", async ({ page }) => {
  await page.goto("/");
  await openFilters(page);
  await page.getByLabel("Availability").selectOption("in_stock");
  await page.getByLabel("Maximum MOQ").fill("10");
  await expect(page.locator('option[value="price_asc"]')).toBeDisabled();
  await page.getByLabel("Price unit").selectOption("unit");
  await page.getByLabel("Sort listings").selectOption("price_asc");
  const filteredCount = await page.locator(".listing-card").count();
  expect(filteredCount).toBeGreaterThan(0);
  await page.goto("/?business=does-not-exist");
  await expect(page.getByRole("heading", { name: "Business not found" })).toBeVisible();
  await page.getByRole("button", { name: "Return to marketplace" }).click();
  await expect(page.getByRole("heading", { name: "ZONE Marketplace", exact: true })).toBeVisible();
});

test("UI-26: demo disclosure, Coimbatore cotton search and clearing both filters", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("ZONE Marketplace");
  await expect(page.getByText("Demo · Fictional listings", { exact: true })).toBeInViewport();
  await expect(page.getByText("Find local shops, suppliers and services across India.", { exact: true })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("Enquiries stay on this device.");
  await expect(page.locator("#market video[src]")).toHaveCount(0);

  const city = page.getByLabel("Search city");
  const query = page.getByRole("combobox", { name: "Search marketplace" });
  await city.selectOption("Coimbatore");
  await query.fill("cotton fabric");
  await expect(page.getByRole("listbox", { name: "Search suggestions" })).toBeVisible();
  await query.press("Escape");
  await expect(query).toBeFocused();
  await expect(query).toHaveAttribute("aria-expanded", "false");
  await expect(query).toHaveValue("cotton fabric");
  await query.press("Enter");

  const count = page.getByRole("status");
  await expect(count).toHaveText("1 business for “cotton fabric”");
  await expect(page.locator(".listing-card")).toHaveAttribute("data-city", "Coimbatore");
  await expect(page.locator(".listing-name")).toHaveText("Loomcrest Textiles");
  await page.getByRole("button", { name: "Clear all", exact: true }).press("Enter");
  await expect(count).toHaveText("28 businesses");
  await expect(city).toHaveValue("");
  await expect(query).toHaveValue("");
  await openFilters(page);
  await expect(page.getByRole("searchbox", { name: "Filter keywords" })).toHaveValue("");
  await expect(page.locator(".listing-card")).toHaveCount(9);
});

test("UI-27: secondary navigation returns focus on Escape and closes after following a link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/zonemarketplace/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const toggle = page.getByRole("button", { name: "Toggle menu" });
  for (const name of ["Discover", "Categories", "Listings"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toBeInViewport();
  }
  await expect(page.locator(".saved-nav")).toBeInViewport();
  await toggle.press("Enter");
  const windowLink = nav.getByRole("link", { name: "ZONE Window" });
  await expect(windowLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(windowLink).toBeHidden();
  await toggle.press("Space");
  await windowLink.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/\/zonemarketplace\/#window$/);
  await expect(windowLink).toBeHidden();
  await expect(page.locator("#window")).toBeInViewport();
  const header = await page.locator(".site-header").boundingBox();
  expect((await page.locator("#window").boundingBox())!.y).toBeGreaterThanOrEqual(header!.height);
});

test("UI-28: search fits a short phone and category shortcuts still work at reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const city = page.getByLabel("Search city");
  const query = page.getByRole("combobox", { name: "Search marketplace" });
  await city.selectOption("Coimbatore");
  await expect(city).toBeInViewport({ ratio: 1 });
  await expect(query).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Search", exact: true })).toBeInViewport({ ratio: 1 });
  await query.fill("cotton fabric");
  await page.getByRole("button", { name: "Clear search query" }).click();
  await expect(query).toBeFocused();
  await query.press("Escape");
  const picker = page.locator(".picker");
  await expect(page.locator("#market video[src]")).toHaveCount(0);
  const browse = page.getByRole("button", { name: "Browse Categories" });
  expect((await browse.boundingBox())!.y).toBeGreaterThan((await picker.boundingBox())!.y);
  await picker.getByRole("button", { name: /Electronics/ }).press("Enter");
  await page.getByRole("button", { name: "Explore electronics" }).press("Enter");
  await expect(page.getByRole("status")).toHaveText("2 businesses");
  await expect(page.locator('.listing-card[data-city="Coimbatore"][data-category="Electronics"]')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("UI-29: navigation from a business restores the requested hash and clears the detail URL", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?business=demo-0-9-0");
  await expect(page.getByRole("heading", { name: "Loomcrest Textiles" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Categories" }).click();
  await expect(page).toHaveURL("/#categories");
  await expect(page.locator("#categories")).toBeInViewport();
  await expect(page.locator(".category-tile")).toHaveCount(14);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Loomcrest Textiles" })).toBeVisible();
});
