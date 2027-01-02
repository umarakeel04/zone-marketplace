import { expect, test, type Locator, type Page } from "@playwright/test";

function value(el: Locator, property: string) {
  return el.evaluate(
    (node, name) => parseFloat(getComputedStyle(node).getPropertyValue(name)) || 0,
    property,
  );
}

async function withoutWebGL(page: Page) {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      return type.includes("webgl") ? null : Reflect.apply(get, this, [type, ...args]);
    } as typeof get;
  });
}

test("Cursor alone changes the featured products while search stays fixed", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 1024, height: 720 });
  await page.goto("/");
  await expect(page.locator(".world:visible .subject-0 img")).toBeVisible({ timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  const input = page.getByRole("combobox", { name: "Search marketplace" });
  await page.locator(".sector").evaluate(node => node.scrollIntoView({behavior:"instant"}));
  const start = await input.boundingBox();
  const art = page.locator(".window-art");
  const clip = { x: 500, y: 180, width: 200, height: 280 };
  await page.mouse.move(28, 120);
  await expect.poll(() => value(art, "--look-x")).toBeLessThan(-0.9);
  const left = await page.screenshot({ clip });
  await page.mouse.move(986, 532);
  await expect.poll(() => value(art, "--look-x")).toBeGreaterThan(0.9);
  expect(left.equals(await page.screenshot({ clip }))).toBe(false);
  expect(await input.boundingBox()).toEqual(start);
  await expect(page.locator(".window-handle")).toHaveAttribute("aria-valuenow", "0");
  await expect(page.locator(".marketplace-vision canvas")).toHaveCount(0);
});

test("Explore carries the active product and heading into the matching results", async ({ page }) => {
  await page.goto("/#window");
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      const transition = start(update);
      void transition.ready.then(() => {
        const parts = document.getAnimations().map(animation => (animation.effect as KeyframeEffect).pseudoElement);
        document.body.dataset.transitions = parts.join(" ");
      });
      return transition;
    };
  });
  await page.locator(".window-action").click();
  await expect(page.locator("#listings h2")).toBeFocused();
  await expect(page.locator(".listing-card[data-category=Electronics]")).toHaveCount(2);
  for (const part of ["window-title", "window-product"]) {
    await expect(page.locator("body")).toHaveAttribute("data-transitions", new RegExp(part));
  }
  await expect(page.locator("html")).not.toHaveAttribute("data-explore");
});

test("Phone scroll leaves the hero in page flow and respects a live motion preference", async ({
  page,
}) => {
  await withoutWebGL(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zonemarketplace/");
  await expect(page.locator(".sector")).toHaveAttribute("data-ready", "true");
  const layer = page.locator(".subject-0").first();
  const measure = () =>
    page
      .locator(".world:visible .subject")
      .evaluateAll((els) => els.map((el) => new DOMMatrix(getComputedStyle(el).transform).m42));
  await page.evaluate(() => window.scrollTo({ top: 270, behavior: "instant" }));
  await expect.poll(async () => (await page.locator("#market").boundingBox())?.y).toBe(-270);
  expect(await value(layer, "--travel")).toBe(0);
  await expect(page.locator(".window-handle")).toHaveAttribute("aria-valuenow", "0");
  await expect(page.locator(".sector video")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(layer).toHaveCSS("transform", "none");
  await page.mouse.move(24, 120);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => value(layer, "--travel")).toBe(0);
  expect(await measure()).toEqual([0, 0, 0]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator(".sector").evaluate(node => node.scrollIntoView({behavior:"instant"}));
  await page.mouse.move(369, 132);
  await expect.poll(() => value(layer, "--look-x")).toBeGreaterThan(0.7);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Scroll and pointer reach the listings, gallery and rewards", async ({
  page,
}) => {
  await withoutWebGL(page);
  await page.goto("/");
  test.setTimeout(60000);
  const inspect = async (selector: string) => {
    const image = page.locator(selector).first();
    await image.evaluate((el) =>
      el.parentElement!.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.mouse.move(42, 200);
    await expect.poll(() => value(image, "--look-x")).toBeLessThan(-0.5);
    const before = await image.evaluate((el) => getComputedStyle(el).translate);
    await page.mouse.move(1230, 540);
    await expect.poll(() => value(image, "--look-x")).toBeGreaterThan(0.5);
    expect(await image.evaluate((el) => getComputedStyle(el).translate)).not.toBe(before);
    const travel = await value(image, "--travel");
    await page.evaluate(() => scrollBy({ top: 125, behavior: "instant" }));
    await expect.poll(() => value(image, "--travel")).toBeGreaterThan(travel + 0.08);
  };
  for (const selector of [
    ".requirement-icon img",
    ".listing-card .listing-media-img",
    ".coin img",
  ]) {
    await inspect(selector);
  }
  await page.locator(".listing-name").first().click();
  await inspect(".detail-stage .gallery-slide-img");
  await page.locator(".gallery-arrow-next").click();
  await inspect(".detail-stage .gallery-object");
});

test("All five worlds play on demand without moving the search field or page", async ({ page }) => {
  test.setTimeout(60000);
  await page.goto("/zonemarketplace/");
  const stage = page.locator(".sector");
  await expect(stage).toHaveAttribute("data-ready", "true");
  await page.evaluate(() => document.fonts.ready);
  await expect(stage.locator("video[src]")).toHaveCount(0);
  await stage.evaluate(node => node.scrollIntoView({ behavior: "instant" }));
  const startY = await page.evaluate(() => scrollY);
  const field = page.getByRole("combobox", { name: "Search marketplace" });
  const start = await field.boundingBox();
  const names = ["Electronics", "Restaurants", "Textiles", "Groceries", "Gifts"];
  for (const [index, name] of names.entries()) {
    await stage.locator(".picker button").nth(index).click();
    await expect(stage.locator(".picker [aria-current=true]")).toContainText(name);
    await expect(stage).toHaveAttribute("data-moving", "false");
    await expect(stage.locator("video")).toHaveCount(0);
    await stage.getByRole("button", { name: "Play 360° view" }).click();
    const video = stage.locator(".world").nth(index).locator("video");
    await expect(video).toBeVisible();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(0.05);
    await stage.getByRole("button", { name: "Stop 360° view" }).click();
    await expect(stage.locator("video")).toHaveCount(0);
    expect(await field.boundingBox()).toEqual(start);
    expect(await page.evaluate(() => scrollY)).toBe(startY);
  }
});

test("Vertical wheel scrolling and Categories links bypass the carousel", async ({ page }) => {
  const turns: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/turns/")) turns.push(request.url());
  });
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto("/");
  const stage = page.locator(".sector");
  const categories = page.locator("#categories");
  await expect(stage).toHaveAttribute("data-ready", "true");
  await page.mouse.move(720, 350);
  await page.mouse.wheel(0, 810);
  await expect(stage).toBeInViewport();
  await expect(page.locator("#market")).not.toBeInViewport();
  await page.mouse.wheel(0, 810);
  await expect(categories).toBeInViewport();
  await expect(stage).not.toBeInViewport();
  await expect(stage.locator(".picker [aria-current=true]")).toContainText("Electronics");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Categories", exact: true })
    .click();
  await expect(page).toHaveURL(/#categories$/);
  await expect.poll(async () => (await categories.boundingBox())?.y).toBeLessThan(115);
  await expect(stage.locator(".picker [aria-current=true]")).toContainText("Electronics");
  await page.goto("/zonemarketplace/#categories");
  await expect(categories).toBeInViewport();
  await expect.poll(async () => (await categories.boundingBox())?.y).toBeLessThan(115);
  expect(turns).toEqual([]);
});
