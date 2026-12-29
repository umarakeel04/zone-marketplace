import { expect, test } from "@playwright/test";

const scenes = [
  ["LOOM", "Explore textiles", "Textiles & Apparel"],
  ["TABLE", "Explore restaurants", "Restaurants"],
  ["SOUND", "Explore electronics", "Electronics"],
];

for (const [index, [word, action, category]] of scenes.entries()) {
  test(`Window • ${word} preview is separate from directory selection`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(index === 1 ? "/zonemarketplace/" : "/");
    const city = page.getByLabel("Search city");
    const query = page.getByRole("searchbox", { name: "Search marketplace" });
    const stage = page.locator(".sector");
    await city.selectOption("Coimbatore");
    await query.fill("cotton fabric");
    await query.press("Escape");
    await expect(page.getByRole("status")).toContainText("28 results");
    const cards = page.locator(".listing-card");
    const original = await cards.allTextContents();
    await stage.getByRole("button", { name: "Next", exact: true }).press("Enter");
    await expect(stage.getByRole("button", { name: "Explore restaurants" })).toBeVisible();
    if (index !== 1) {
      await stage.getByRole("button", { name: index ? "Next" : "Previous" }).press("Space");
    }
    await expect(stage.locator(".window-word")).toHaveText(word);
    await expect(stage.locator(".window-index")).toHaveText(`0${index + 1} / 03`);
    await expect(city).toHaveValue("Coimbatore");
    await expect(query).toHaveValue("cotton fabric");
    expect(await cards.allTextContents()).toEqual(original);
    await page.getByRole("button", { name: "Explore globe" }).click();
    await expect(stage).toHaveCount(0);
    await expect(page.locator("#market canvas")).toHaveCount(1);
    await page.locator(".art canvas").press("ArrowRight");
    await page.getByRole("button", { name: "Back to showcase" }).click();
    await expect(page.locator(".art")).toHaveCount(0);
    await expect(query).toHaveValue("cotton fabric");
    await stage.getByRole("button", { name: action }).press("Enter");
    await expect(
      page.locator(`.listing-card[data-category="${category}"][data-city="Coimbatore"]`),
    ).toHaveCount(2);
    await expect(cards).toHaveCount(2);
  });
}

test("Window • bounded pointer and keyboard rotation with reset", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider", { name: "Turn featured products" });
  await expect(slider).toBeVisible({ timeout: 15000 });
  const box = (await slider.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 8, box.y + box.height / 2);
  await page.mouse.up();
  await expect(slider).toHaveAttribute("aria-valuenow", "-10");
  await slider.press("ArrowLeft");
  await expect(slider).toHaveAttribute("aria-valuenow", "-10");
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", "-5");
  await slider.press("Home");
  await expect(slider).toHaveAttribute("aria-valuenow", "0");
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuenow", "15");
  await page.getByRole("button", { name: "Reset view" }).click();
  await expect(slider).toBeFocused();
  await expect(slider).toHaveAttribute("aria-valuenow", "0");
});

test("Window • functional poster and category controls without WebGL", async ({ page }) => {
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
  await page.goto("/zonemarketplace/");
  const stage = page.locator(".sector");
  await expect(stage.getByRole("slider")).toHaveCount(0);
  await stage.getByRole("button", { name: "Previous" }).click();
  await expect(stage.locator("img")).toHaveAttribute("alt", /Graphite/);
  await expect(stage.locator(".still-life")).toHaveCSS("opacity", "1");
  expect(
    await stage.locator("img").evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return image.naturalWidth;
    }),
  ).toBeGreaterThanOrEqual(640);
  await stage.getByRole("button", { name: "Explore electronics" }).click();
  await expect(page.locator('.listing-card[data-category="Electronics"]')).toHaveCount(9);
});

test("Window • rapid input and typing during a live transition", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator(".sector");
  const query = page.getByRole("searchbox", { name: "Search marketplace" });
  await expect(stage.getByRole("slider")).toBeVisible({ timeout: 15000 });
  await page.getByLabel("Search city").selectOption("Chennai");
  await query.fill("cot");
  const before = await query.boundingBox();
  // Fire in a single task so out-of-order image decodes cannot pick the winner.
  await stage.evaluate((node) => {
    for (const name of ["Next", "Previous", "Next", "Next", "Previous"]) {
      node.querySelector<HTMLButtonElement>('[aria-label="' + name + '"]')!.click();
    }
  });
  await query.pressSequentially("ton");
  await expect(stage.locator(".window-word")).toHaveText("TABLE", { timeout: 10000 });
  await expect(stage).toHaveAttribute("data-moving", "false");
  await expect(stage.locator(".window-action")).toHaveText("Explore restaurants");
  await expect(query).toHaveValue("cotton");
  await expect(query).toBeFocused();
  expect(await query.boundingBox()).toEqual(before);
  await expect(page.getByLabel("Search city")).toHaveValue("Chennai");
  await query.press("Escape");
  await stage.locator(".window-action").click();
  await expect(
    page.locator('.listing-card[data-category="Restaurants"][data-city="Chennai"]'),
  ).toHaveCount(2);
});

test("Window • stale downloads cannot replace a newer choice, total failure retains the last scene", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  let release!: () => void;
  const stalled = new Promise<void>((resolve) => {
    release = resolve;
  });
  let fail = false;
  await page.route(/\/table-[^/]+\.webp$/, async (route) => {
    if (fail) return route.abort();
    await stalled;
    return route.continue();
  });
  await page.goto("/");
  const stage = page.locator(".sector");
  const next = stage.getByRole("button", { name: "Next" });
  const previous = stage.getByRole("button", { name: "Previous" });
  await expect(stage.getByRole("slider")).toBeVisible({ timeout: 15000 });
  const pending = page.waitForRequest(/\/table-[^/]+\.webp$/);
  await next.click();
  await pending;
  await expect(stage.locator(".window-action")).toHaveText("Explore textiles");
  await next.click();
  await expect(stage.locator(".window-action")).toHaveText("Explore electronics");
  const finished = page.waitForResponse(/\/table-[^/]+\.webp$/);
  release();
  await finished;
  await expect(stage.locator(".window-word")).toHaveText("SOUND");
  await expect(stage).toHaveAttribute("data-moving", "false");
  fail = true;
  await page.reload();
  await previous.click();
  await expect(stage.locator(".window-action")).toHaveText("Explore electronics");
  await previous.click();
  await expect(stage.getByRole("alert")).toHaveText(/Preview unavailable/);
  await expect(stage.locator(".window-word")).toHaveText("SOUND");
  await expect(stage.locator(".window-action")).toHaveText("Explore electronics");
  await next.click();
  await expect(stage.getByRole("alert")).toHaveCount(0);
  await expect(stage.locator(".window-word")).toHaveText("LOOM");
});

test("Window • delayed or failed object texture keeps the matching poster and action", async ({
  page,
}) => {
  await page.route(/\/table-(?!1280-|640-)[^/]+\.webp$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 850));
    await route.abort();
  });
  await page.goto("/");
  const stage = page.locator(".sector");
  await expect(stage.getByRole("slider")).toBeVisible({ timeout: 15000 });
  await stage.getByRole("button", { name: "Next" }).click();
  await expect(stage.locator(".window-action")).toHaveText("Explore restaurants");
  await expect(stage).toHaveAttribute("data-moving", "false");
  await expect(stage.locator(".still-life")).toHaveCSS("opacity", "1");
  await expect(stage.locator("img")).toHaveAttribute("alt", /dosa/);
  await expect(stage.getByRole("slider")).toHaveCount(0);
  await stage.locator(".window-action").click();
  await expect(page.locator('.listing-card[data-category="Restaurants"]')).toHaveCount(9);
});

test("Window • horizontal touch switches scenes and vertical touch scrolls", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  try {
    await page.goto("/");
    const stage = page.locator(".sector");
    await expect(stage.getByRole("slider")).toBeVisible({ timeout: 15000 });
    const session = await page.context().newCDPSession(page);
    async function swipe(dx: number, dy: number) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: 213, y: 675 }],
      });
      for (let i = 1; i <= 4; i++) {
        await session.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: 213 + (dx * i) / 4, y: 675 + (dy * i) / 4 }],
        });
      }
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    }
    await swipe(-130, 3);
    await expect(stage.locator(".window-word")).toHaveText("TABLE");
    await expect(stage).toHaveAttribute("data-moving", "false");
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await swipe(120, 4);
    await expect(stage.locator(".window-word")).toHaveText("LOOM");
    await swipe(4, -165);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(25);
    await expect(stage.locator(".window-word")).toHaveText("LOOM");
  } finally {
    await page.close();
  }
});

test("Scene colours follow visitors into business details and back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const shell = page.locator(".market");
  const surfaces = () =>
    page
      .locator(".site-header, .featured-section, .requirement-section, .results-section, footer")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
  const first = await surfaces();
  expect(first).toHaveLength(5);
  await page.locator(".window-arrows button").last().click();
  await expect(shell).toHaveAttribute("data-palette", "TABLE");
  const second = await surfaces();
  second.forEach((value, i) => expect(value).not.toEqual(first[i]));
  await page.locator(".listing-card .listing-name").first().click();
  await expect(page.locator(".detail-page")).toBeVisible();
  await expect(shell).toHaveAttribute("data-palette", "TABLE");
  await expect(page.locator(".detail-spec-card")).toHaveCSS("background-color", second[0]);
  await page.locator(".detail-back-btn").click();
  await expect(page.locator(".window-word")).toHaveText("TABLE");
  expect(await surfaces()).toEqual(second);
  await expect(page.locator(".category-object")).toHaveCount(14);
  expect(
    await page.locator(".category-object").evaluateAll(async (images: HTMLImageElement[]) => {
      await Promise.all(
        images.map((image) => {
          image.loading = "eager";
          return image.decode();
        }),
      );
      return new Set(images.map((img) => img.currentSrc)).size;
    }),
  ).toEqual(14);
});

test("Narrow phone keeps controls apart and the business gallery stable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".window-arrows button").last().click();
  await expect(page.locator(".window-word")).toHaveText("TABLE");
  const action = (await page.locator(".window-action").boundingBox())!;
  const globe = (await page.locator(".globe-toggle").boundingBox())!;
  expect(action.x + action.width).toBeLessThan(globe.x);
  await page.locator(".window-action").click();
  await page.locator(".listing-card .listing-name").first().click();
  const stage = page.locator(".detail-stage");
  const photo = (await stage.boundingBox())!;
  for (let i = 1; i < 4; i++) {
    await page.locator(".gallery-arrow-next").click();
    await expect(stage.locator(".gallery-counter")).toHaveText(i + 1 + " / 4");
    await expect(stage.locator(".gallery-object")).toBeVisible();
    expect((await stage.boundingBox())!.height).toBe(photo.height);
    expect(await stage.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  }
  await page.locator('footer a[href="#categories"]').click();
  await expect(page.locator("#categories h2")).toBeInViewport();
  await expect(page.locator(".market")).toHaveAttribute("data-palette", "TABLE");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
