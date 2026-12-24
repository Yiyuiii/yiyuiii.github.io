import { expect, test } from "@playwright/test";

for (const route of ["/toys/", "/en/toys/"]) {
  test(`${route} draws every game once, opens local games and isolates external visits`, async ({ page, context }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const requests = [];
    page.on("request", request => requests.push(new URL(request.url()).hostname));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const draw = page.locator("[data-game-draw]");
    const next = draw.locator("[data-game-next]");
    const play = draw.locator("a[data-game-play]");
    await expect(next).toBeVisible();

    const sites = page.locator("#picks [data-game-site]");
    await expect(sites).toHaveCount(2);
    const guests = await page.locator("template#guest-games").evaluate(template =>
      Array.from(template.content.querySelectorAll("a"), link => link.href));
    const locals = await page.locator("#database details.toy-entry, #quick-challenges details.toy-entry, #logic-puzzles details.toy-entry")
      .evaluateAll(nodes => nodes.map(node => "#" + node.id));
    const all = new Set([...guests, ...locals]);
    expect(all.size).toBe(guests.length + 9);
    expect(all.size).toBeGreaterThanOrEqual(20);
    const search = JSON.parse(await page.locator("#site-search-data").textContent());
    const sitesInSearch = search.filter(item => item.url.includes("#pick-")).map(item => item.url);
    const cards = await page.locator("#picks article").evaluateAll(nodes => nodes.map(node => node.id));
    expect(sitesInSearch).toEqual(cards.map(id => route + "#" + id));

    const shelves = await page.locator("#picks a[href^='https:']").evaluateAll(nodes =>
      nodes.map(node => ({ href: node.href, target: node.target, rel: node.rel })));
    for (const link of shelves) {
      expect(link.target).toBe("_blank");
      expect(link.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
    }
    const hosts = new Set([...guests, ...shelves.map(link => link.href)].map(href => new URL(href).hostname));
    const gameHosts = await sites.evaluateAll(nodes => nodes.map(node => node.querySelector("a").hostname));
    expect(guests.every(url => gameHosts.includes(new URL(url).hostname))).toBe(true);

    const tools = page.locator(".toy-picks__resources--tools");
    await expect(page.locator("#web-tools + .toy-picks__note")).toContainText(route === "/toys/" ? "免费" : "free");
    for (const id of ["edit-images", "pdf", "diagrams"]) {
      const choices = tools.locator("#pick-" + id + " a");
      await expect(choices).toHaveCount(2);
      const links = await choices.evaluateAll(nodes => nodes.map(node => node.href));
      expect(links.every(url => !all.has(url))).toBe(true);
    }

    const first = await play.getAttribute("href");
    await next.click();
    await expect(play).not.toHaveAttribute("href", first);

    // Collect both full rounds in the page, avoiding a round trip per card.
    const rounds = await draw.evaluate((root, count) => {
      const link = root.querySelector("[data-game-play]");
      return Array.from({ length: count }, (_, index) => {
        if (index) root.querySelector("[data-game-next]").click();
        return link.getAttribute("href");
      });
    }, all.size * 2 - 1);
    rounds.unshift(first);
    expect(new Set(rounds.slice(0, all.size))).toEqual(all);
    expect(new Set(rounds.slice(all.size))).toEqual(all);
    expect(rounds[all.size - 1]).not.toBe(rounds[all.size]);

    const choose = local => draw.evaluate((root, [onSite, limit]) => {
      const link = root.querySelector("[data-game-play]");
      for (let step = 0; step <= limit; step++) {
        const href = link.getAttribute("href");
        if (href.startsWith("#") === onSite) return href;
        root.querySelector("[data-game-next]").click();
      }
      throw new Error("No game found");
    }, [local, all.size]);

    const guest = await choose(false);
    await expect(play).toHaveAttribute("target", "_blank");
    await expect(play).toHaveAttribute("rel", "external noopener noreferrer");
    await context.route(guest, intercepted => intercepted.fulfill({ contentType: "text/html", body: "<title>Stub</title>" }));
    const popup = page.waitForEvent("popup");
    await play.click();
    const tab = await popup;
    await expect(tab).toHaveURL(guest);
    await tab.close();

    const local = await choose(true);
    await expect(play).not.toHaveAttribute("target", /.+/);
    await play.click();
    await expect(page.locator(local)).toHaveAttribute("data-toy-load-state", "ready");
    await expect(page).toHaveURL(url => url.hash === local);
    await page.locator(local + " > summary").click();
    await play.click();
    await expect(page.locator(local)).toHaveAttribute("open", "");
    expect(requests.filter(host => hosts.has(host))).toEqual([]);
    for (const width of [320, 390, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("the external shelf and fallback game work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ baseURL: process.env.SITE_URL || "http://localhost:62091", javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/toys/");
    await expect(page.locator("#picks [data-game-site]")).toHaveCount(2);
    await expect(page.locator("#picks a[href]").first()).toBeVisible();
    await expect(page.locator("[data-game-next]")).toBeHidden();
    await expect(page.locator("[data-game-play]")).toHaveAttribute("href", /^https:/);
  } finally {
    await context.close();
  }
});

test("search points to local comparisons and unavailable randomness leaves a working link", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Crypto.prototype, "getRandomValues", {
      value() { throw new Error("unavailable"); },
    });
  });
  await page.goto("/toys/");
  await expect(page.locator("[data-game-next]")).toBeHidden();
  await expect(page.locator("[data-game-play]")).toHaveAttribute("href", /^https:/);
  await page.locator("#search-toggle").click();
  await page.locator("#site-search-input").fill("Photopea");
  await page.locator('#search-results a[href="/toys/#pick-edit-images"]').click();
  await expect(page.locator("#pick-edit-images")).toBeInViewport();
});
