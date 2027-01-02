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
