import { expect, test } from "@playwright/test";

test("Fourteen photo tiles filter the directory and retain selection on reload", async ({ page }) => {
  await page.goto("/#categories");
  const images = page.locator(".category-tile img");
  await expect(images).toHaveCount(14);
  expect(new Set(await images.evaluateAll(nodes => nodes.map(node => node.getAttribute("src")))).size).toBe(14);
  const tile = page.locator(".category-tile").filter({ hasText: "Electronics" });
  await expect(tile).toHaveCSS("transform", "none");
  await tile.click();
  await expect(page).toHaveURL(/category=Electronics/);
  await page.reload();
  await expect(tile).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".listing-card")).toHaveCount(2);
});

test("The coin viewer supports a full turn, keyboard reset and Escape", async ({page}) => {
  await page.goto("/zonemarketplace/");
  await page.locator(".view-coin").click();
  const coin = page.getByRole("slider", {name:"Rotate ZONE Coin"});
  await expect(coin).toHaveAttribute("aria-disabled","false");
  await coin.press("ArrowLeft");
  await expect(coin).toHaveAttribute("aria-valuenow","95");
  await coin.press("ArrowRight");
  await expect(coin).toHaveAttribute("aria-valuenow","0");
  await coin.press("ArrowUp");
  await coin.press("Home");
  await expect(coin).toHaveAttribute("aria-valuenow","0");
  await coin.press("Escape");
  await expect(page.locator("#coinView")).toBeHidden();
  await expect(page.locator(".view-coin")).toBeFocused();
});

test("About topics share one section and show their own photograph", async ({ page }) => {
  await page.goto("/#about-marketplace");
  const story = page.locator(".marketplace-vision .story");
  await expect(story).toHaveCount(1);
  await expect(page.locator(".about-topics a")).toHaveCount(3);
  for (const [index, photo] of ["textile", "prints", "flowers"].entries()) {
    await page.locator(".about-topics a").nth(index).click();
    await expect(story.locator(".feature")).toHaveCount(4);
    await expect(story.locator(".story-photo")).toHaveAttribute("src", "/editorial/" + photo + ".webp");
    await expect.poll(() => story.locator(".story-photo").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("Directory cards show the current city with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#listings");
  const card = page.locator(".listing-card").first();
  await card.getByRole("combobox").selectOption({ index: 1 });
  await expect(card.locator(".category-tag")).toHaveText(
    (await card.getAttribute("data-category")) + " · " + (await card.getAttribute("data-city")),
  );
});

test("Local picks lead into the directory and heading strokes replay on entry", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#categories + #local-picks + #listings")).toHaveCount(1);
  const picks = page.locator("#local-picks");
  await expect(picks.getByRole("heading")).toHaveText("Around Coimbatore");
  await expect(picks.locator(".pick-name button")).toHaveText([
    "Saffronlane Kitchen", "Petal & Parcel", "Pixelnest Electronics",
  ]);
  for (const selector of [".sketch-city", ".sketch-explore", ".sketch-about", ".sketch-city"]) {
    const word = page.locator(selector);
    await expect(word).toHaveAttribute("data-ink", "ready");
    await word.evaluate(el => el.scrollIntoView({block: "center", behavior: "instant"}));
    await expect(word).toHaveAttribute("data-ink", "draw");
    await expect(word.locator("path").first()).toHaveCSS("animation-name", "draw-ink");
  }
  await expect(picks.locator(".pen-heart path")).toHaveCSS("stroke-dashoffset", "0px");
  await picks.getByRole("button", { name: "View all" }).click();
  await expect(page).toHaveURL(/city=Coimbatore#listings/);
  await expect(page.locator("#listings h2")).toBeInViewport();
  await expect(page.locator(".listing-card:not([data-city=Coimbatore])")).toHaveCount(0);
});

test("Local cards follow the chosen city and share bookmarks, comparisons and filters", async ({ page }) => {
  await page.goto("/zonemarketplace/");
  await page.getByLabel("Search city").selectOption("Chennai");
  const picks = page.locator("#local-picks");
  await expect(picks.getByRole("heading")).toHaveText("Around Chennai");
  await expect(picks.locator(".category-tag")).toHaveText([/Chennai/, /Chennai/, /Chennai/]);
  await picks.locator(".pick-bookmark").first().click();
  await expect(page.locator(".saved-nav b")).toHaveText("1");
  await picks.getByText("Compare +", {exact: true}).first().click();
  await expect(page.locator(".selection-tray")).toContainText("1 of 3 selected");
  await picks.getByText("Remove", {exact: true}).click();
  await expect(page.locator(".selection-tray")).toHaveCount(0);
  await picks.getByRole("button", { name: "Filters for local listings" }).click();
  await expect(page.getByLabel("City", {exact: true})).toHaveValue("Chennai");
  await page.locator(".saved-nav").click();
  await expect(page.locator(".listing-card")).toHaveAttribute("data-city","Chennai");
  await expect(page.locator(".listing-name")).toHaveText("Saffronlane Kitchen");
});

test("Phone local picks scroll inside the page and reduced motion keeps the art visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#local-picks");
  const grid = page.locator(".picks-grid");
  await expect(grid).toBeInViewport();
  expect((await page.locator("#local-picks").boundingBox())!.height).toBeLessThan(844);
  for (const path of [".pen-heart path", ".sketch-explore path", ".pen-star path"]) {
    await expect(page.locator(path).first()).toHaveCSS("animation-name", "none");
    await expect(page.locator(path).first()).toHaveCSS("stroke-dasharray", "none");
  }
  await expect(grid.locator("article").last()).not.toBeInViewport();
  await grid.evaluate(el => { el.scrollLeft = el.scrollWidth; });
  await expect(grid.locator("article").last()).toBeInViewport({ratio: .95});
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await grid.locator("article").last().getByText("Enquire").click();
  await expect(page.getByRole("region", { name: "Demo enquiry" })).toBeInViewport();
  await expect(page.locator("h1")).toContainText("Pixelnest Electronics");
  await page.goBack();
  await expect(grid.locator("article").last()).toBeInViewport({ ratio: .95 });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.locator("#local-picks").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator(".dock")).toHaveAttribute("data-hidden", "true");
});
