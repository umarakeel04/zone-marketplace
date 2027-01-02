import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("Shared search restores city, category and keyword on refresh and in another tab", async ({page, context}) => {
  await page.goto("/?utm_source=demo#market");
  await page.getByLabel("Search city").selectOption("Coimbatore");
  await page.getByRole("combobox", {name: "Search marketplace"}).fill("leptop");
  await page.getByRole("button", {name: "Search", exact: true}).click();
  await page.getByRole("button", {name: "Filters", exact: true}).click();
  await page.getByLabel("Category", {exact: true}).selectOption("Electronics");
  await expect(page).toHaveURL(/category=Electronics/);
  const link = new URL(page.url());
  expect(Object.fromEntries(link.searchParams)).toEqual({
    q: "leptop", category: "Electronics", city: "Coimbatore", utm_source: "demo",
  });
  await page.reload();
  const shared = await context.newPage();
  await shared.goto(link.href);
  for (const tab of [page, shared]) {
    await expect(tab.locator(".listing-card")).toHaveCount(1);
    await expect(tab.locator(".listing-card")).toHaveAttribute("data-city", "Coimbatore");
    await expect(tab.locator(".listing-card")).toHaveAttribute("data-category", "Electronics");
    await expect(tab.getByRole("combobox", {name: "Search marketplace"})).toHaveValue("leptop");
    await expect(tab.locator("#listings")).toBeInViewport();
  }
});

test("Browser Back restores the selected branch, loaded cards and scroll position", async ({page}) => {
  await page.goto("/#listings");
  await page.getByRole("button", {name: "Load more listings"}).click();
  const cards = page.locator(".listing-card");
  const card = cards.nth(14);
  await card.getByRole("combobox").selectOption({index: 2});
  const selected = await card.getAttribute("data-id");
  const link = card.locator(".listing-name");
  await link.evaluate(el => el.scrollIntoView({block:"center", behavior:"instant"}));
  const offset = await page.evaluate(() => scrollY);
  await link.click();
  await expect(page).toHaveURL(/\/business\//);
  await expect(page.getByRole("heading", {name: "Business overview"})).toBeVisible();
  await page.goBack();
  await expect(cards).toHaveCount(18);
  await expect(card).toHaveAttribute("data-id", selected!);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(offset, 0);
  await expect(link).toBeInViewport();
});

test("Home and branch pages have titles and content before scripts run", async ({browser, baseURL}) => {
  const page = await browser.newPage({javaScriptEnabled:false, baseURL});
  await page.goto("/");
  const first = page.locator(".listing-card .listing-name").first();
  const name = (await first.innerText()).trim();
  await expect(first).toHaveAttribute("href", /^\/business\//);
  await first.click();
  await expect(page).toHaveTitle(new RegExp(name));
  await expect(page.getByRole("heading", {name: "Business overview"})).toBeVisible();
  await page.getByRole("link", {name:"All business locations"}).click();
  const locations = page.locator("section a");
  await expect(locations).toHaveCount(168);
  expect(new Set(await locations.evaluateAll(links => links.map(link => link.getAttribute("href")))).size).toBe(168);
  await page.close();
});

test("Past dates are rejected and saved enquiries are readable after reopening the site", async ({page}) => {
  await page.goto("/");
  await page.locator(".listing-card").first().getByRole("button", {name: "Enquire", exact: true}).click();
  const form = page.getByRole("region", {name:"Demo enquiry"});
  await form.getByLabel("Requirement").fill("Looking for samples");
  const date = form.getByLabel(/Expected date/);
  await date.fill("2020-01-01");
  await expect(form.getByRole("alert")).toContainText("future date");
  const save = form.getByRole("button", {name:"Save demo enquiry"});
  await expect(save).toBeDisabled();
  await date.fill("2099-03-12");
  await save.click();
  await expect(form.getByRole("status")).toContainText("Demo enquiry saved");
  await page.goto("/");
  await page.getByRole("button", {name:"Toggle menu"}).click();
  await page.getByRole("button", {name:"My enquiries"}).click();
  const dialog = page.getByRole("dialog", {name:"My enquiries"});
  await expect(dialog.locator("article")).toContainText("Looking for samples");
  await expect(dialog).toContainText("2099-03-12");
  await dialog.getByRole("button", {name:/View business/}).click();
  await expect(page).toHaveURL(/\/business\//);
  await expect(dialog).toHaveCount(0);
});

test("Phone autoplays a muted portrait loop, honours pause and reaches local businesses within three screens", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/");
  const film = page.locator(".hero-film");
  await expect(film).toHaveAttribute("src", /^\/v3\/hero-phone\.mp4/);
  await expect.poll(() => film.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.2);
  for (const attr of ["muted", "playsInline", "loop"]) await expect(film).toHaveJSProperty(attr, true);
  await expect(film).toHaveJSProperty("videoWidth",720);
  await expect(film).toHaveJSProperty("videoHeight",1280);
  // The local row is now the first opportunity to open a business. Keep the
  // three-screen budget for that card and limit the distance to the full directory.
  await page.evaluate(() => document.fonts.ready);
  const screensTo = (selector: string) => page.locator(selector).first()
    .evaluate(el => el.getBoundingClientRect().top / innerHeight);
  expect(await screensTo(".picks-grid article")).toBeLessThan(3);
  expect(await screensTo("#listings")).toBeLessThan(3.5);
  expect(await page.locator("#market").evaluate(el => getComputedStyle(el, "::before").backgroundImage)).toContain("radial-gradient");
  await page.getByRole("button", {name:"Pause background animation"}).click();
  await page.setViewportSize({width:844,height:390});
  await expect(film).toHaveJSProperty("paused",true);
  await page.getByRole("button", {name:"Play background animation"}).click();
  await expect(film).toHaveAttribute("src", /^\/v3\/hero\.mp4/);
  await expect(film).toHaveJSProperty("paused",false);
});

test("Reduced motion and Data Saver wait for a tap before loading a phone film", async ({page}) => {
  await page.setViewportSize({width:360,height:760});
  for (const saveData of [false,true]) {
    if (saveData) {
      await page.addInitScript(() => Object.defineProperty(navigator, "connection", {value:{saveData:true}}));
      await page.emulateMedia({reducedMotion:"no-preference"});
    }
    await page.goto("/");
    await expect(page.locator(".hero-film")).not.toHaveAttribute("src");
    await page.getByRole("button", {name:"Play background animation"}).click();
    await expect(page.locator(".hero-film")).toHaveAttribute("data-playing","true");
  }
});

test("A blocked mobile autoplay can be resumed with a direct gesture", async ({page}) => {
  await page.setViewportSize({width:320,height:568});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (this.matches(".hero-film") && !navigator.userActivation.isActive) {
        return Promise.reject(new DOMException("blocked", "NotAllowedError"));
      }
      return play.call(this);
    };
  });
  await page.goto("/");
  await expect(page.locator(".hero-film")).toHaveAttribute("src", /hero-phone/);
  await page.getByRole("button", {name:"Play background animation"}).click();
  await expect(page.locator(".hero-film")).toHaveAttribute("data-playing","true");
});

test("Cotton fabric shows one supplier and prepares the selected branch", async ({page}) => {
  await page.goto("/#requirements");
  const panel = page.locator("#requirements");
  await panel.getByLabel("Product or service").fill("cotton fabric");
  await panel.getByRole("button", {name:"Find matching businesses"}).click();
  await expect(panel.locator("h3")).toHaveText("1 matching business");
  await expect(panel.locator(".match-title-link")).toHaveText("Loomcrest Textiles");
  const cities = panel.getByLabel("Change city for Loomcrest Textiles");
  await expect(cities.locator("option")).toHaveCount(6);
  await cities.selectOption({label:"Chennai"});
  await panel.getByRole("button", {name:"Prepare enquiry"}).click();
  await expect(page).toHaveURL(/loomcrest-textiles-chennai/);
  await expect(page.getByRole("region", {name:"Demo enquiry"}).getByLabel("Requirement")).toHaveValue("cotton fabric");
});

test("Small phone dock leaves ZONE Window thumbnails usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/#window");
  const picker = page.locator("#window .picker");
  await expect(picker).toBeInViewport({ ratio: 1 });
  await expect.poll(() => picker.evaluate(el => {
    const dock = document.querySelector(".dock")!.getBoundingClientRect();
    return el.getBoundingClientRect().bottom <= dock.top;
  })).toBe(true);
  await picker.getByRole("button", {name:/Restaurants/}).click();
  await expect(page.locator(".window-action")).toHaveText("Explore restaurants");
});

test("Enquiry deletion requires confirmation and survives a reload", async ({page}) => {
  await page.goto("/");
  await page.locator(".listing-card").first().getByRole("button", {name:"Enquire", exact:true}).click();
  await page.getByRole("region", {name:"Demo enquiry"}).getByLabel("Requirement").fill("Test sample");
  await page.getByRole("button", {name:"Save demo enquiry"}).click();
  await page.getByRole("button", {name:"View my enquiries"}).click();
  const dialog = page.getByRole("dialog", {name:"My enquiries"});
  const remove = dialog.getByRole("button", {name:"Delete", exact:true});
  await remove.click();
  await dialog.getByRole("button", {name:"Cancel"}).click();
  await expect(dialog.locator("article")).toContainText("Test sample");
  await remove.click();
  await dialog.getByRole("button", {name:"Delete enquiry"}).click();
  await expect(dialog.getByRole("status")).toContainText("Enquiry deleted");
  await dialog.getByRole("button", {name:"Close enquiry history"}).click();
  await expect(page.locator(".enquiry-success")).toHaveCount(0);
  await expect(page.getByRole("region", {name:"Demo enquiry"}).getByLabel("Requirement")).toHaveValue("");
  await page.reload();
  await page.getByRole("button", {name:"Toggle menu"}).click();
  await page.getByRole("button", {name:"My enquiries"}).click();
  await expect(dialog).toContainText("No enquiries saved yet");
});

test("Crawlers can find canonical pages and social images without JavaScript", async ({request}) => {
  const robots = await (await request.get("/robots.txt")).text();
  const origin = robots.match(/Sitemap: (https?:\/\/[^/]+)\/sitemap.xml/)?.[1];
  expect(origin).toBeTruthy();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  expect(new Set(urls).size).toBe(170);
  expect(urls).toHaveLength(170);
  expect(urls).toContain(origin + "/");
  expect(urls).toContain(origin + "/business/");
  for (const url of [origin + "/", origin + "/business/", urls.find(u => u.includes("/business/") && !u.endsWith("/business/"))!]) {
    const html = await (await request.get(new URL(url).pathname)).text();
    expect(html).toContain('rel="canonical" href="' + url + '"');
    expect(html).toContain('property="og:image" content="' + origin + '/zone-share.jpg"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
  }
  expect((await request.get("/zone-share.jpg")).headers()["content-type"]).toContain("image/jpeg");
});
