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

test("Local picks share bookmarks and filters with the directory", async ({ page }) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.goto("/zonemarketplace/");
  await page.getByLabel("Search city").selectOption("Chennai");
  const area = page.locator("#local-picks");
  await expect(area.locator("h2")).toHaveText("Around Chennai");
  await area.getByRole("button", {name:"Bookmark Petal & Parcel"}).click();
  await expect(page.locator(".saved-nav b")).toHaveText("1");
  await area.getByRole("button", {name:"Filters for local listings"}).click();
  await expect(page.locator("#directory-filters")).toBeVisible();
  await expect(page.getByLabel("City", {exact:true})).toHaveValue("Chennai");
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

test("The discovery dock follows rounded sections and the sketches replay on return", async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 960 });
  await page.goto("/");
  const word = page.locator(".sketch-looking");
  const path = word.locator("path").first();
  await expect(word).toHaveAttribute("data-ink", "ready");
  for (const [selector, link] of [
    ["#window", "Discover"], ["#categories", "Categories"], ["#local-picks", "Listings"],
    ["#listings", "Listings"], ["#categories", "Categories"],
  ]) {
    const section = page.locator(selector);
    await section.evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    await expect(page.locator(".dock [aria-current]")).toHaveText(link);
    if (selector !== "#listings") await expect(page.locator(".dock")).toBeInViewport();
    if (selector === "#categories") {
      await expect(section).not.toHaveCSS("border-top-left-radius", "0px");
      await expect(word).toHaveAttribute("data-ink", "draw");
      await expect(path).toHaveCSS("animation-name", "draw-ink");
    }
    if (selector === "#listings") await expect(word).toHaveAttribute("data-ink", "ready");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(path).toHaveCSS("animation-name", "none");
  await expect(path).toHaveCSS("stroke-dasharray", "none");
});

test("Phone sketches clear wrapped text and the dock yields to local actions", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/zonemarketplace/#categories");
  const line = page.locator(".sketch-what .pen-line");
  await expect(line).toBeInViewport();
  const rect = (await line.boundingBox())!;
  expect(rect.y + rect.height).toBeLessThan((await page.locator(".sketch-looking").boundingBox())!.y);
  const button = page.locator(".picks-grid .branch-actions button").first();
  await button.evaluate(el => {
    const dock = document.querySelector(".dock")!.getBoundingClientRect();
    window.scrollBy({ top: el.getBoundingClientRect().top - dock.top, behavior: "instant" });
  });
  await expect(page.locator(".dock")).not.toBeInViewport();
  await button.click({ trial: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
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
