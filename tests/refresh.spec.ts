import { expect, test } from "@playwright/test";

test("All category rows drop on each return from above and below", async ({page}) => {
  await page.goto("/");
  const grid = page.locator(".category-grid");
  await grid.evaluate(el => {
    el.addEventListener("animationstart", e => {
      if ((e as AnimationEvent).animationName === "tumble") {
        el.setAttribute("data-drops", String(Number(el.getAttribute("data-drops")) + 1));
      }
    });
  });
  const jump = (selector: string) => page.locator(selector).evaluate(el =>
    el.scrollIntoView({block: "center", behavior: "instant"}));
  for (const [i, stop] of ["#market", ".rewards", "#window"].entries()) {
    await jump(stop);
    await expect(page.locator("#categories")).not.toHaveClass(/arrived/);
    await jump(".category-grid");
    await expect(grid).toHaveAttribute("data-drops",String(14*(i+1)),{timeout:9000});
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await jump(".rewards");
  await jump(".category-grid");
  await expect(grid.locator("button").first()).toHaveCSS("animation-name","none");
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

test("About cards, orbits and the dock respond to scrolling and pause", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  const stories = page.locator(".marketplace-vision .story");
  await expect(stories).toHaveCount(1);
  await expect(page.locator(".about-topics a")).toHaveCount(3);
  const first = stories.first();
  await first.evaluate(el => el.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator(".dock")).not.toBeInViewport();
  await expect(first).toHaveCSS("background-color", "rgb(13, 13, 19)");
  await expect(first.locator(".feature")).toHaveCount(4);
  await expect(first.locator(".feature").last()).toBeInViewport({ ratio: 0.99 });
  const orbit = first.locator(".orbit-tracer").first();
  await expect(orbit).toHaveCSS("animation-play-state", "running");
  await first.locator(".freeze").click();
  await expect(orbit).toHaveCSS("animation-play-state", "paused");
  await first.getByRole("button", { name: "Local search" }).click();
  await expect(first.locator(".feature.lit h3")).toHaveText("Local search");
  await page.evaluate(() => window.scrollBy({ top: -120, behavior: "instant" }));
  await expect(page.locator(".dock")).toBeInViewport();
});

test("Local picks and directory cards show the current city with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const first = page.locator(".picks-grid article").first();
  await expect.poll(() => first.evaluate(el => el.clientWidth)).toBeGreaterThan(325);
  await expect(first.locator(".category-tag")).toHaveText("Restaurants · Coimbatore");
  await first.hover();
  await expect(first).toHaveCSS("transform", "none");
  await expect(first.getByRole("button", { name: "Enquire" })).toBeVisible();
  await expect(page.locator(".orbit-tracer").first()).toHaveCSS("animation-name", "none");
  const card = page.locator(".listing-card").first();
  await card.getByRole("combobox").selectOption({ index: 1 });
  await expect(card.locator(".category-tag")).toHaveText(
    (await card.getAttribute("data-category")) + " · " + (await card.getAttribute("data-city")),
  );
});
