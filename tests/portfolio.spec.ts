import { expect, test } from "@playwright/test";

const BREAKPOINTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
] as const;

const INTERNAL_ROUTES = ["/", "/work/telex", "/work/75-club", "/work/ppr", "/resume"];

test.describe("Portfolio QA suite", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const bp of BREAKPOINTS) {
      test(`layout, nav, hero, images, and zero console errors at ${bp.name} (${colorScheme})`, async ({
        page,
      }) => {
        const consoleErrors: string[] = [];
        const failedRequests: string[] = [];

        page.on("pageerror", (err) => consoleErrors.push(err.message));
        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("response", (res) => {
          if (res.url().startsWith("http://127.0.0.1:3100") && res.status() >= 400) {
            failedRequests.push(`${res.status()} ${res.url()}`);
          }
        });

        await page.emulateMedia({ colorScheme });
        await page.setViewportSize({ width: bp.width, height: bp.height });
        await page.goto("/", { waitUntil: "load" });
        await page.waitForTimeout(900);

        // 1. No console errors or failed local requests
        expect(consoleErrors).toEqual([]);
        expect(failedRequests).toEqual([]);

        // 2. No horizontal overflow
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

        // 3. Header <= 80px and single-line desktop nav
        const navBox = await page.locator("header").boundingBox();
        expect(navBox).not.toBeNull();
        expect(navBox!.height).toBeLessThanOrEqual(80);

        if (bp.width >= 1024) {
          const navLinks = page.locator("header nav a");
          const count = await navLinks.count();
          expect(count).toBeGreaterThanOrEqual(4);
          const tops = new Set<number>();
          for (let i = 0; i < count; i++) {
            const box = await navLinks.nth(i).boundingBox();
            expect(box).not.toBeNull();
            tops.add(Math.round(box!.y));
          }
          expect(tops.size).toBe(1);
        }

        // 4. Hero headline <= 2 lines on desktop, CTAs inside first viewport, no wrapped CTA labels
        const heroCheck = await page.evaluate(() => {
          const h1 = document.querySelector("main section:first-of-type h1");
          if (!h1) return null;
          const h1Style = getComputedStyle(h1);
          const lineHeight = parseFloat(h1Style.lineHeight);
          const h1Height = h1.getBoundingClientRect().height;
          const approxLines = Math.round(h1Height / lineHeight);
          const ctas = Array.from(document.querySelectorAll("main section:first-of-type a")).slice(
            0,
            2
          );
          return {
            approxLines,
            ctasVisible: ctas.every((el) => {
              const r = el.getBoundingClientRect();
              return r.top >= 0 && r.bottom <= window.innerHeight;
            }),
            ctaNoWrap: ctas.every((el) => el.getBoundingClientRect().height <= 56),
          };
        });
        expect(heroCheck).not.toBeNull();
        if (bp.width >= 1024) {
          expect(heroCheck!.approxLines).toBeLessThanOrEqual(2);
        }
        expect(heroCheck!.ctasVisible).toBe(true);
        expect(heroCheck!.ctaNoWrap).toBe(true);

        // 9. Zero em dashes (U+2014) or en dashes (U+2013) in visible text or metadata
        const dashHits = await page.evaluate(() => {
          const visible = document.body.innerText || "";
          const metaDesc =
            document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
          const combined = visible + " " + document.title + " " + metaDesc;
          return (combined.match(/[\u2014\u2013]/g) || []).length;
        });
        expect(dashHits).toBe(0);

        // 10. All visible images have non-empty alt and load cleanly after scroll
        await page.evaluate(async () => {
          const step = 700;
          for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 120));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(300);

        const imgCheck = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs.map((img) => ({
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt"),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
          }));
        });
        expect(imgCheck.length).toBeGreaterThan(0);
        for (const img of imgCheck) {
          expect(img.alt && img.alt.trim().length > 0).toBe(true);
          expect(img.complete).toBe(true);
          expect(img.naturalWidth).toBeGreaterThan(0);
        }
      });
    }
  }

  test("internal routes return 200 and external links carry noopener noreferrer", async ({
    page,
    request,
  }) => {
    for (const route of INTERNAL_ROUTES) {
      const res = await request.get(route);
      expect(res.status()).toBe(200);
      const html = await res.text();
      expect(html).not.toMatch(/[\u2014\u2013]/);
    }

    await page.goto("/", { waitUntil: "load" });
    const badExternalLinks = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a[target="_blank"]'))
        .map((a) => ({
          href: a.getAttribute("href"),
          rel: a.getAttribute("rel") || "",
        }))
        .filter((item) => !item.rel.includes("noopener") || !item.rel.includes("noreferrer"));
    });
    expect(badExternalLinks).toEqual([]);
  });

  test("contact form handles invalid errors, server failure fallback, honeypot, and valid submission", async ({
    page,
    request,
  }) => {
    await page.goto("/#contact", { waitUntil: "load" });

    // Invalid submission shows inline errors
    await page.getByRole("button", { name: "Start a project" }).click();
    await expect(page.locator("#contact-name-error")).toBeVisible();
    await expect(page.locator("#contact-email-error")).toBeVisible();
    await expect(page.locator("#contact-message-error")).toBeVisible();

    // Server failure fallback displays mailto link
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "Email delivery is not configured right now. Please email directly.",
        }),
      });
    });

    await page.locator("#contact-name").fill("Priya Nair");
    await page.locator("#contact-email").fill("priya@localstore.example");
    await page.locator("#contact-need").selectOption("Website");
    await page
      .locator("#contact-message")
      .fill("Looking for a responsive storefront for our shop.");
    await page.getByRole("button", { name: "Start a project" }).click();

    await expect(page.locator('#contact [role="alert"]')).toBeVisible();
    await expect(
      page.locator('#contact [role="alert"] a[href^="mailto:krkesavaraja67@gmail.com"]')
    ).toBeVisible();

    // Valid submission shows confirmation card with option to send another message
    await page.unroute("**/api/contact");
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, remaining: 2, limit: 3 }),
      });
    });
    await page.getByRole("button", { name: "Start a project" }).click();
    await expect(page.getByText("Message received")).toBeVisible();
    await expect(page.getByText("2 of 3 messages remaining this minute.")).toBeVisible();

    await page.getByRole("button", { name: "Send another message" }).click();
    await expect(page.locator("#contact-message")).toBeVisible();
    await expect(page.locator("#contact-message")).toHaveValue("");

    // Honeypot API rejection returns 200 silent accept without sending
    const honeypotRes = await request.post("/api/contact", {
      data: {
        name: "Bot Tester",
        email: "bot@example.com",
        need: "Website",
        message: "Automated spam inquiry with filled honeypot field.",
        website: "https://spam.invalid",
      },
    });
    expect(honeypotRes.status()).toBe(200);
    const honeypotJson = (await honeypotRes.json()) as { ok: boolean };
    expect(honeypotJson.ok).toBe(true);

    // Rate limiter allows 3 requests per minute per IP, blocks 4th with 429
    const testIp = "203.0.113.42";
    const samplePayload = {
      name: "Rate Tester",
      email: "rate@example.com",
      need: "Website",
      message: "Checking the three messages per minute rate limit.",
    };
    for (let i = 0; i < 3; i++) {
      const r = await request.post("/api/contact", {
        data: samplePayload,
        headers: { "x-forwarded-for": testIp },
      });
      expect(r.status()).not.toBe(429);
      expect(r.headers()["x-ratelimit-limit"]).toBe("3");
    }
    const blocked = await request.post("/api/contact", {
      data: samplePayload,
      headers: { "x-forwarded-for": testIp },
    });
    expect(blocked.status()).toBe(429);
    expect(blocked.headers()["retry-after"]).toBeTruthy();
  });

  test("reduced motion disables marquee animation, pinning, and manifesto opacity hiding", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.waitForTimeout(500);

    const reducedChecks = await page.evaluate(() => {
      const track = document.querySelector(".marquee-track");
      const trackAnim = track ? getComputedStyle(track).animationName : "";
      const manifestoWords = Array.from(document.querySelectorAll(".manifesto-word"));
      const allOpaque = manifestoWords.every(
        (el) => parseFloat(getComputedStyle(el).opacity) === 1
      );
      const pinnedCards = Array.from(document.querySelectorAll(".stack-card")).filter(
        (el) => getComputedStyle(el).position === "fixed"
      );
      return {
        trackAnim,
        allOpaque,
        pinnedCount: pinnedCards.length,
      };
    });

    expect(reducedChecks.trackAnim).toBe("none");
    expect(reducedChecks.allOpaque).toBe(true);
    expect(reducedChecks.pinnedCount).toBe(0);
  });

  test("mobile menu traps focus, closes on Escape, and keyboard navigation works", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "load" });

    const menuTrigger = page.getByRole("button", { name: "Open navigation menu" });
    await menuTrigger.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();

    // Tab cycles inside overlay
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      const insideOverlay = await page.evaluate(() => {
        const dlg = document.getElementById("mobile-nav-overlay");
        return dlg ? dlg.contains(document.activeElement) : false;
      });
      expect(insideOverlay).toBe(true);
    }

    // Escape closes overlay and restores focus to menu button
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    const triggerFocused = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-controls="mobile-nav-overlay"]');
      return document.activeElement === btn;
    });
    expect(triggerFocused).toBe(true);
  });
});
