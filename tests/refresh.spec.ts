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
