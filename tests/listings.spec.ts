import { expect, test } from "@playwright/test";

test("A city change keeps saving, comparison and the enquiry tied to the right branches", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/zonemarketplace/");
  const card = page.locator(".listing-card").first();
  const city = card.getByRole("combobox");
  const original = await city.inputValue();
  const save = card.locator(".branch-save");
  const compare = card.getByRole("checkbox");
  await save.click();
  await card.getByText("More", { exact: true }).click();
  await compare.check();
  await city.selectOption({ index: 1 });
  const alternate = await city.inputValue();
  expect(alternate).not.toBe(original);
  await expect(card).toHaveAttribute("data-id", alternate);
  await expect(save).toHaveAttribute("aria-pressed", "false");
  await expect(compare).not.toBeChecked();
  await compare.check();
  const tray = page.getByRole("complementary", { name: "Comparison tray" });
  await expect(tray.locator("img")).toHaveCount(2);
  await card.getByText("Enquire", { exact: true }).click();
  await expect(page.getByRole("region", { name: "Demo enquiry" })).toBeVisible();
  expect(new URL(page.url()).searchParams.get("business")).toBe(alternate);
  await page.getByRole("button", { name: "Back to marketplace" }).click();
  await expect(city).toHaveValue(alternate);
  await expect(tray.locator("img")).toHaveCount(2);
  await tray
    .getByRole("button", { name: /^Remove / })
    .last()
    .click();
  await expect(tray.locator("img")).toHaveCount(1);
  await page.locator(".saved-nav").click();
  await expect(card).toHaveAttribute("data-id", original);
  await expect(city).toHaveCount(0);
});

test("Hover keeps the photo visible and comparison sends a copy of its photo into the tray", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator(".listing-card").first();
  await card.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const photo = card.locator("img");
  await photo.evaluate((el: HTMLImageElement) => el.decode());
  await card.hover({ position: { x: 80, y: 80 } });
  await expect(card.locator(".branch-panel")).toBeHidden();
  await expect(card).not.toHaveCSS("transform", "none");
  await page.mouse.move(0, 0);
  await expect(card.locator(".branch-panel")).toBeHidden();
  await card.getByText("More", { exact: true }).click();
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const flight = document.querySelector<HTMLImageElement>(".compare-flight");
      if (flight && flight.getAnimations().length) {
        document.body.dataset.flying = flight.src;
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true });
  });
  await card.getByRole("checkbox").check();
  await expect(page.locator("body")).toHaveAttribute(
    "data-flying",
    await photo.evaluate((el: HTMLImageElement) => el.currentSrc),
  );
  await expect(page.locator(".compare-flight")).toHaveCount(0);
});

test("Phone panel stays within the photo and supports touch, keyboard and reduced motion", async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  await page.goto("/");
  const card = page.locator(".listing-card").first();
  const more = card.getByRole("button", { name: "More", exact: true });
  const panel = card.locator(".branch-panel");
  const compare = card.getByRole("checkbox");
  const readLayout = () =>
    card.locator(".branch-body").evaluate((el: HTMLElement) => [el.offsetTop, el.offsetHeight]);
  await expect(compare).toBeEnabled();
  await more.scrollIntoViewIfNeeded();
  const layout = await readLayout();
  await more.tap();
  await expect(panel).toBeInViewport({ ratio: 0.99 });
  expect(await panel.boundingBox()).toEqual(await card.locator(".branch-shot").boundingBox());
  expect(await readLayout()).toEqual(layout);
  await expect(card).toHaveCSS("transform", "none");
  await card.getByText("Less", { exact: true }).tap();
  await more.press("Enter");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(panel).toBeFocused();
  await card.getByRole("button", { name: "Enquire" }).focus();
  await page.keyboard.press("Tab");
  await expect(compare).toBeFocused();
  await page.keyboard.press("Space");
  await expect(compare).toBeChecked();
  await expect(page.locator(".compare-flight")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(more).toBeFocused();
  await expect(page.locator(".selection-tray")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.close();
});
