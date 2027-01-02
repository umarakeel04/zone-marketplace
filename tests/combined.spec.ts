import { expect, test } from "@playwright/test";

test("V3 keeps the fast moving artwork in the hero and stops it offscreen", async ({ page }) => {
  await page.goto("/");
  const film = page.locator("#market .hero-film");
  await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.1);
  await expect(page.locator(".hero-film")).toHaveCount(1);
  await expect(film).toHaveJSProperty("videoWidth", 1600);
  await expect(film).toHaveJSProperty("videoHeight", 900);
  await page.getByRole("button", { name: "Pause background animation" }).click();
  await expect(film).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Play background animation" }).click();
  await expect(film).toHaveJSProperty("paused", false);
  await page.locator("#window").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await page.evaluate(() => window.scrollBy({ top: 160, behavior: "instant" }));
  await expect(film).toHaveJSProperty("paused", true);
  await expect(page.locator("#window .window-action")).toHaveText("Explore electronics");
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.evaluate(() => window.scrollTo(0,0));
  await expect(film).toHaveJSProperty("paused", true);
});

test("Directory bookmarks retain the selected city", async ({ page }) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.goto("/zonemarketplace/");
  await page.getByLabel("Search city").selectOption("Chennai");
  await page.getByLabel("Search marketplace").fill("flowers");
  await page.getByLabel("Search marketplace").press("Enter");
  await page.locator(".listing-card").filter({ hasText: "Petal & Parcel" }).locator(".branch-save").click();
  await expect(page.locator(".saved-nav b")).toHaveText("1");
  await page.locator(".saved-nav").click();
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await expect(page.locator(".listing-name")).toHaveText("Petal & Parcel");
  await expect(page.locator(".listing-card")).toHaveAttribute("data-city","Chennai");
});

test("Hero search submits a city and keyword from a short phone", async ({ page }) => {
  await page.setViewportSize({width:320,height:568});
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.goto("/");
  await page.getByLabel("Search city").selectOption("Coimbatore");
  await page.getByLabel("Search marketplace").fill("laptops");
  await page.getByLabel("Search marketplace").press("Enter");
  await expect(page.locator(".listing-card")).toHaveCount(1);
  await expect(page.locator(".listing-card")).toHaveAttribute("data-city","Coimbatore");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("The discovery dock follows the local picks and animated headings", async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 960 });
  await page.goto("/");
  await expect(page.locator("h1 .pen-line")).toHaveCount(1);
  await expect(page.locator("h1 .pen-line path")).toHaveCSS("animation-name", "draw-ink");
  for (const [selector, link] of [
    ["#window", "Discover"], ["#categories", "Categories"], ["#local-picks", "Listings"], ["#listings", "Listings"], ["#categories", "Categories"],
  ]) {
    const section = page.locator(selector);
    await section.evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    await expect(page.locator(".dock [aria-current]")).toHaveText(link);
    if (selector !== "#listings") await expect(page.locator(".dock")).toBeInViewport();
    if (selector === "#categories") await expect(section).not.toHaveCSS("border-top-left-radius", "0px");
  }
});

test("Phones use the portrait artwork without downloading desktop media", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const assets: string[] = [];
  page.on("request", req => assets.push(new URL(req.url()).pathname));
  await page.goto("/zonemarketplace/");
  const poster = page.locator(".hero-poster img");
  await expect(poster).toHaveCSS("object-fit", "contain");
  expect(await poster.evaluate((img: HTMLImageElement) => img.naturalHeight > img.naturalWidth)).toBe(true);
  expect(assets).toContain("/v3/hero-phone.webp");
  expect(assets).not.toContain("/v3/hero.webp");
  expect(assets).not.toContain("/v3/hero.mp4");
  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => document.fonts.ready);
  expect(await page.locator(".category-tile").evaluateAll(tiles => tiles.every(t => t.scrollWidth <= t.clientWidth))).toBe(true);
});

for (const [width, height, radius] of [[1500, 960, 30], [390, 844, 14]]) {
  test(`Hero fills the viewport and rounds only on scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/#market");
    const hero = page.locator("#market");
    const scroll = (top: number) => page.evaluate(y => window.scrollTo({ top: y, behavior: "instant" }), top);
    await expect(hero).toHaveCSS("border-radius", "0px");
    expect(await hero.boundingBox()).toEqual({ x: 0, y: 0, width, height });
    if (await page.evaluate(() => CSS.supports("(animation-timeline: scroll(root)) and (animation-range: 0px 64px)"))) {
      await scroll(32);
      await expect(hero).toHaveCSS("border-bottom-left-radius", `${radius / 2}px`);
    }
    await scroll(120);
    await expect(hero).toHaveCSS("border-bottom-left-radius", `${radius}px`);
    await expect(hero).toHaveCSS("border-bottom-right-radius", `${radius}px`);
    await expect(hero).toHaveCSS("border-top-left-radius", "0px");
    for (const section of ["#categories", ".rewards", ".marketplace-vision"]) {
      await expect(page.locator(section)).toHaveCSS("border-top-left-radius", `${radius}px`);
    }
    await scroll(0);
    await expect(hero).toHaveCSS("border-radius", "0px");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await scroll(120);
    await expect(hero).toHaveCSS("animation-name", "none");
    await expect(hero).toHaveCSS("border-bottom-left-radius", `${radius}px`);
    await scroll(0);
    await expect(hero).toHaveCSS("border-radius", "0px");
  });
}
