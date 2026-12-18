import { expect, test } from "@playwright/test";

test("desktop demo search, category links, and globe controls", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page
      .getByRole("heading", { name: "ZONE Marketplace", exact: false })
      .first(),
  ).toBeVisible();
  const globe = page.getByLabel(
    "Marketplace globe. Drag or use the left and right arrows to rotate.",
  );
  await expect(globe).toBeVisible();
  await page.getByRole("button", { name: "Pause globe" }).click();
  await expect(page.getByRole("button", { name: "Play globe" })).toBeVisible();
  await globe.focus();
  await globe.press("ArrowRight");
  await page
    .getByRole("searchbox", { name: "Search marketplace" })
    .fill("laptops");
  await page.getByRole("button", { name: "Search →" }).click();
  const dialog = page.getByRole("dialog", { name: "Explore categories" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByText("Phones, laptops and accessories"),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Gifts" }).click();
  await expect(
    dialog.getByText("Flowers, gift baskets and personalized cards"),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  await page.getByRole("searchbox").fill("nothing matches");
  await page.getByRole("button", { name: "Search →" }).click();
  await expect(
    dialog.getByText("No sample matches. Try a category above."),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.locator('.art .node[aria-label="Hotels"]').click();
  await expect(dialog.getByText("Rooms, inns and short stays")).toBeVisible();
  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  expect(errors).toEqual([]);
});

test("feature networks, WebGL render or image fallback, and coin preview on marketplace route", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/zonemarketplace/");
  await expect(
    page.getByRole("heading", { name: "About Market Place" }),
  ).toBeVisible();
  const section = page.locator('section[id="0"]');
  const object = section.locator(".object");
  await object.scrollIntoViewIfNeeded();
  // Wait until the asynchronous renderer mounts (on a WebGL-enabled browser).
  await expect(object.locator("canvas")).toBeVisible({ timeout: 20000 });
  await object.focus();
  await object.press("ArrowRight");
  const port = section.getByRole("button", { name: "Vendor Verification" });
  await port.click();
  await expect(port).toHaveAttribute("aria-pressed", "true");
  await expect(section.locator(".feature").first()).toHaveClass(/lit/);
  await section
    .getByRole("button", { name: "Pause network animation" })
    .click();
  await expect(
    section.getByRole("button", { name: "Play network animation" }),
  ).toBeVisible();
  await section.getByRole("button", { name: "Reset rotation" }).click();
  await page.getByRole("button", { name: "Enlarge ZONE Coin" }).click();
  const coin = page.getByRole("dialog", { name: "ZONE Coin close-up" });
  await expect(coin).toBeVisible();
  await coin.getByRole("button", { name: "Close preview" }).click();
  await expect(coin).not.toBeVisible();
  expect(errors).toEqual([]);
});

test("responsive navigation and no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "ZONE Market Place" })
    .click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("searchbox")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("preserves scene images when WebGL is unsupported", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      type: string,
      ...args: unknown[]
    ) {
      if (
        type === "webgl" ||
        type === "webgl2" ||
        type === "experimental-webgl"
      )
        return null;
      return Reflect.apply(getContext, this, [type, ...args]);
    } as typeof getContext;
  });
  await page.goto("/");
  const object = page.locator('section[id="0"] .object');
  await object.scrollIntoViewIfNeeded();
  await expect(object.locator("img")).toBeVisible();
  await expect(page.locator('section[id="0"] .legend span')).toHaveText(
    "Select a feature",
  );
  await expect(object.locator("canvas")).toHaveCount(0);
  await page
    .locator('section[id="0"]')
    .getByRole("button", { name: "Smart Discovery" })
    .click();
  await expect(page.locator('section[id="0"] .legend span')).toHaveText(
    "Smart Discovery",
  );
});

test("sticky header tracks the full scroll range and keeps anchor targets visible", async ({ page }) => {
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
  await expect(header).toHaveClass(/is-scrolled/);
  expect((await header.boundingBox())?.y).toBeCloseTo(0, 0);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(progress).toHaveAttribute("aria-valuenow", "100");
  expect((await header.boundingBox())?.y).toBeCloseTo(0, 0);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(progress).toHaveAttribute("aria-valuenow", "0");
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.locator(".jump").getByRole("link", { name: "About Vendors" }).click();
  expect((await page.locator('section[id="1"]').boundingBox())!.y)
    .toBeGreaterThanOrEqual((await header.boundingBox())!.height);
});

test("mobile header and menu remain usable when scrolled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zonemarketplace/");
  await page.evaluate(() => {
    const el = document.scrollingElement!;
    window.scrollTo(0, (el.scrollHeight - el.clientHeight) / 2);
  });
  const header = page.locator(".site-header");
  expect((await header.boundingBox())?.y).toBeCloseTo(0, 0);
  await expect(page.getByRole("progressbar", { name: "Page scroll progress" }))
    .toHaveAttribute("aria-valuenow", "50");
  const menu = page.getByRole("button", { name: "Toggle menu" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
