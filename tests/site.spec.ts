import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages = ["/"];

/** Speed Insights only exists on Vercel; locally its script 404s, which is expected. */
function isExpectedNoise(text: string) {
  return text.includes("_vercel/speed-insights") || text.includes("speed-insights");
}

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !isExpectedNoise(message.text() + (message.location().url ?? ""))) {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    const url = response.url();
    if (response.status() >= 400 && !isExpectedNoise(url)) errors.push(`${response.status()} ${url}`);
  });
  return errors;
}

for (const path of pages) {
  test.describe(`page ${path}`, () => {
    test("loads without errors, has one h1, no horizontal overflow", async ({ page }) => {
      const errors = trackErrors(page);
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Daniel Koryat/);
      expect(await page.title(), "no em dash in the tab title").not.toContain("\u2014");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

    test("has no detectable accessibility violations (light and dark)", async ({ page }) => {
      // Reduced motion shows every scroll-reveal element at once, so axe sees final colours.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      for (const theme of ["light", "dark"] as const) {
        await page.evaluate((value) => document.documentElement.classList.toggle("dark", value === "dark"), theme);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        const summary = results.violations.map((v) => `${theme}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target}`);
        expect(summary).toEqual([]);
      }
    });
  });
}

test("every internal link resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href]", (links) => links.map((a) => (a as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin !== new URL(page.url()).origin) continue;
      const key = url.pathname;
      if (seen.has(key)) continue;
      seen.add(key);
      const response = await request.get(key);
      expect(response.status(), `${key} linked from ${path}`).toBe(200);
      if (url.hash) {
        await page.goto(url.pathname);
        await expect(page.locator(url.hash), `anchor ${url.hash} on ${url.pathname}`).toHaveCount(1);
        await page.goto(path);
      }
    }
  }
  expect(seen.size).toBeGreaterThanOrEqual(3);
});

test("résumé files download with the right type", async ({ request }) => {
  const pdf = await request.get("/Daniel_Koryat_Resume.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  const body = await pdf.body();
  expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  expect(body.length).toBeGreaterThan(50_000);

  const docx = await request.get("/Daniel_Koryat_Resume.docx");
  expect(docx.status()).toBe(200);
  expect(docx.headers()["content-type"]).toContain("officedocument.wordprocessingml");
});

test("old links redirect", async ({ request }) => {
  const cases: [string, string][] = [
    ["/api/resume", "/Daniel_Koryat_Resume.pdf"],
    ["/api/resume?format=docx", "/Daniel_Koryat_Resume.docx"],
    ["/resume", "/Daniel_Koryat_Resume.pdf"],
    ["/cv", "/Daniel_Koryat_Resume.pdf"],
    ["/work/hybrid-retrieval", "/#work"],
  ];
  for (const [from, to] of cases) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect([301, 307, 308], from).toContain(response.status());
    expect(response.headers()["location"], from).toMatch(new RegExp(`^${to.replace(/[.?#]/g, "\\$&")}`));
  }
});

test("scroll-reveal content becomes visible", async ({ page }) => {
  await page.goto("/");
  const last = page.locator("[data-reveal]").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveClass(/is-visible/);
  await expect(last).toHaveCSS("opacity", "1");
});

test("reduced motion shows everything without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const opacities = await page.$$eval("[data-reveal]", (els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities.every((value) => value === "1")).toBe(true);
});

test("nav highlights the section in view", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav");
  await page.goto("/");
  await expect(page.locator('header nav [aria-current="location"]')).toHaveCount(0);
  await page.locator("#skills").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("skills")!.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(page.locator('header nav [aria-current="location"]')).toHaveText("Skills");
});

test("download button fetches the PDF", async ({ page }) => {
  await page.goto("/");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Résumé (PDF)", exact: true }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("Daniel_Koryat_Resume.pdf");
});

test("unknown pages return 404", async ({ request }) => {
  expect((await request.get("/does-not-exist")).status()).toBe(404);
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: /light and dark theme/ }).click();
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);
});

test("follows the system dark preference on first visit", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await page.locator("#mobile-nav").getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#mobile-nav")).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-nav")).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("skip link moves focus to the main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("metadata, structured data and crawl files", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://danielkoryat.com");
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
  expect(jsonLd["@type"]).toBe("Person");
  expect(jsonLd.sameAs).toContain("https://github.com/danielkoryat");

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://danielkoryat.com/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://danielkoryat.com</loc>");
  expect((await request.get("/google6dbd0d502889106e.html")).status()).toBe(200);
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toContain("image/png");
});

test("security headers are set", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("no confidential or retired claims appear in the pages", async ({ page }) => {
  const banned = [
    /sidekick/i,
    /nemotron/i,
    /postgres/i,
    /\bSQL\b/,
    /3\+ years/i,
    /AWS Certified/i,
    /fine-tun/i,
    /mentor/i,
    /led a team/i,
    /Toronto/i,
    /\+972|647-947/,
  ];
  for (const path of pages) {
    await page.goto(path);
    const text = await page.locator("body").innerText();
    for (const pattern of banned) expect(text, `${pattern} on ${path}`).not.toMatch(pattern);
  }
});
