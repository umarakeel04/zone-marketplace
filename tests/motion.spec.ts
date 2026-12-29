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

test("Cursor alone changes the WebGL products and storefront while search stays fixed", async ({
  page,
}) => {
  test.setTimeout(60000);
  // Count submissions to each WebGL canvas. A screenshot of the transparent
  // storefront also includes the separate feature highlights behind it.
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype;
    const draw = gl.drawElements;
    gl.drawElements = function (...args) {
      const canvas = this.canvas;
      if (canvas instanceof HTMLCanvasElement && canvas.parentElement?.classList.contains("object")) {
        canvas.dataset.draws = String(Number(canvas.dataset.draws ?? 0) + 1);
      }
      return draw.apply(this, args);
    };
  });
  await page.setViewportSize({ width: 1024, height: 720 });
  await page.goto("/");
  await expect(page.locator(".window-canvas")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  const input = page.getByRole("searchbox", { name: "Search marketplace" });
  const start = await input.boundingBox();
  const art = page.locator(".window-art");
  const clip = { x: 810, y: 180, width: 200, height: 280 };
  await page.mouse.move(28, 120);
  await expect.poll(() => value(art, "--look-x")).toBeLessThan(-0.9);
  const left = await page.screenshot({ clip });
  await page.mouse.move(986, 532);
  await expect.poll(() => value(art, "--look-x")).toBeGreaterThan(0.9);
  expect(left.equals(await page.screenshot({ clip }))).toBe(false);
  expect(await input.boundingBox()).toEqual(start);
  await expect(page.locator(".window-handle")).toHaveAttribute("aria-valuenow", "0");
  const object = page.locator(".object").first();
  await object.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const model = object.locator("canvas");
  await expect(model).toBeVisible({ timeout: 15000 });
  const submissions = async () => Number(await model.getAttribute("data-draws"));
  const first = await submissions();
  await page.mouse.move(25, 412);
  await expect.poll(submissions).toBeGreaterThan(first);
  const toggle = page.locator(".freeze").first();
  await toggle.click();
  await expect(toggle).toHaveAccessibleName("Play network animation");
  const frozen = await submissions();
  await page.mouse.move(762, 296, { steps: 5 });
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  expect(await submissions()).toBe(frozen);
});

test("Phone scroll moves fallback layers independently and respects a live motion preference", async ({
  page,
}) => {
  await withoutWebGL(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zonemarketplace/");
  const layer = page.locator(".subject-0").first();
  const measure = () =>
    page
      .locator(".subject")
      .evaluateAll((els) => els.map((el) => new DOMMatrix(getComputedStyle(el).transform).m42));
  await page.evaluate(() => window.scrollTo({ top: 270, behavior: "instant" }));
  await expect.poll(async () => (await measure())[0]).toBeLessThan(-3);
  expect((await measure())[1]).toBeGreaterThan(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(layer).toHaveCSS("transform", "none");
  await page.mouse.move(24, 120);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => value(layer, "--travel")).toBe(0);
  expect(await measure()).toEqual([0, 0, 0]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.mouse.move(369, 132);
  await expect.poll(() => value(layer, "--look-x")).toBeGreaterThan(0.7);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("Scroll and pointer reach the category shelf, listings, gallery and rewards", async ({ page }) => {
  await withoutWebGL(page);
  await page.goto("/");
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
    ".category-object",
    ".atrio-thumb img",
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
