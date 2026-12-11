import { expect, test } from "@playwright/test";

function toLocalISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

test.describe("Bay 4 Auto Wash E2E", () => {
  test("routes navigation and smooth-scroll anchor links", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /Proper hand wash/i }),
    ).toBeVisible();

    // Verify CSS smooth scroll and scroll-margin-top on anchored sections
    const scrollInfo = await page.evaluate(() => {
      const htmlStyle = window.getComputedStyle(document.documentElement);
      const servicesEl = document.getElementById("services");
      const servicesStyle = servicesEl
        ? window.getComputedStyle(servicesEl)
        : null;
      return {
        scrollBehavior: htmlStyle.scrollBehavior,
        scrollMarginTop: servicesStyle?.scrollMarginTop,
      };
    });
    expect(scrollInfo.scrollBehavior).toBe("smooth");
    expect(scrollInfo.scrollMarginTop).toBe("84px");

    // Click hero CTA smooth-scroll anchor to #booking
    await page.getByRole("link", { name: /Book a Wash/i }).click();
    await expect(page).toHaveURL(/#booking/);
    await expect(page.locator("#booking")).toBeInViewport();

    // Navigate to dedicated /services, /pricing, /gallery, /booking, and /contact pages
    const nav = page.getByRole("navigation", { name: "Primary navigation" });

    await nav.getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Ten focused jobs/i }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Fixed rates/i }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Gallery" }).click();
    await expect(page).toHaveURL(/\/gallery$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Drag across real bay finishes/i }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Booking" }).click();
    await expect(page).toHaveURL(/\/booking$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Reserve your time slot/i }),
    ).toBeVisible();

    await nav.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Find us off 100 Feet Road/i }),
    ).toBeVisible();
  });

  test("pricing tab switching and Book This pre-filling", async ({ page }) => {
    await page.goto("/");

    // Default Hatchback Premium price is ₹899
    await expect(page.getByTestId("pricing-amount-premium")).toContainText(
      "₹899",
    );

    // Switch to SUV tab -> ₹1,249
    await page.getByTestId("pricing-tab-suv").click();
    await expect(page.getByTestId("pricing-amount-premium")).toContainText(
      "₹1,249",
    );

    // Switch to Bike tab -> ₹449
    await page.getByTestId("pricing-tab-bike").click();
    await expect(page.getByTestId("pricing-amount-premium")).toContainText(
      "₹449",
    );

    // Switch back to Sedan and click Book This on Ultimate (₹1,999)
    await page.getByTestId("pricing-tab-sedan").click();
    await expect(page.getByTestId("pricing-amount-ultimate")).toContainText(
      "₹1,999",
    );
    await page.getByTestId("book-this-ultimate").click();

    // Booking form should now be pre-filled with Sedan + Ultimate and live total ₹1,999
    await expect(page.getByTestId("booking-vehicle-sedan")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("booking-package-ultimate")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("booking-live-total")).toContainText(
      "₹1,999",
    );

    // Also check /pricing Book This navigates to /booking pre-filled
    await page.goto("/pricing");
    await page.getByTestId("pricing-tab-suv").click();
    await page.getByTestId("book-this-basic").click();
    await expect(page).toHaveURL(/\/booking\?vehicle=suv&package=basic/);
    await expect(page.getByTestId("booking-vehicle-suv")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("booking-live-total")).toContainText("₹699");
  });

  test("calendar disabled dates, slot selection, validation, live total, and WhatsApp confirmation", async ({
    page,
  }) => {
    await page.goto("/booking");

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Check yesterday is disabled if in the same month
    if (today.getDate() > 1) {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      const yIso = toLocalISO(yesterday);
      await expect(page.getByTestId(`calendar-day-${yIso}`)).toBeDisabled();
    }

    // Find next Tuesday in the current month or next month and confirm it is disabled
    const probe = new Date(today.getFullYear(), today.getMonth(), 1);
    while (probe.getDay() !== 2) {
      probe.setDate(probe.getDate() + 1);
    }
    const tueIso = toLocalISO(probe);
    await expect(page.getByTestId(`calendar-day-${tueIso}`)).toBeDisabled();

    // Find a future open date (not Tuesday) in current month, or advance month
    const openDate = new Date(today);
    openDate.setDate(today.getDate() + 1);
    while (openDate.getDay() === 2) {
      openDate.setDate(openDate.getDate() + 1);
    }
    if (openDate.getMonth() !== today.getMonth()) {
      await page.getByRole("button", { name: "Next month" }).click();
    }
    const openIso = toLocalISO(openDate);
    await page.getByTestId(`calendar-day-${openIso}`).click();

    // Slot 13:00 is always unavailable/disabled; 09:00 is available
    await expect(page.getByTestId("slot-13:00")).toBeDisabled();
    await page.getByTestId("slot-09:00").click();
    await expect(page.getByTestId("slot-09:00")).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    // Submit empty form to verify validation errors
    await page.getByTestId("booking-submit").click();
    await expect(page.getByTestId("error-name")).toBeVisible();
    await expect(page.getByTestId("error-phone")).toBeVisible();
    await expect(page.getByTestId("error-vehicleModel")).toBeVisible();

    // Enter invalid Indian phone number
    await page.locator("#booking-name").fill("Ananya Rao");
    await page.locator("#booking-phone").fill("1234567890");
    await page.locator("#booking-model").fill("VW Virtus GT");
    await page.getByTestId("booking-submit").click();
    await expect(page.getByTestId("error-phone")).toContainText(
      "10-digit Indian mobile number",
    );

    // Switch to Sedan + Premium (₹1,049) + Engine Bay add-on (₹399) + Doorstep (₹149) = ₹1,597
    await page.getByTestId("booking-vehicle-sedan").click();
    await page.getByTestId("booking-package-premium").click();
    await expect(page.getByTestId("booking-live-total")).toContainText(
      "₹1,049",
    );

    await page.getByTestId("booking-addon-addon-engine").click();
    await expect(page.getByTestId("booking-live-total")).toContainText(
      "₹1,448",
    );

    await page.getByTestId("booking-mode-doorstep").click();
    await expect(page.getByTestId("booking-live-total")).toContainText(
      "₹1,597",
    );

    // Valid phone & doorstep address
    await page.locator("#booking-phone").fill("9845012345");
    await page
      .locator("#booking-address")
      .fill("Flat 304, Palm Meadows, Indiranagar");
    await page.locator("#booking-notes").fill("Basement pillar 12");

    await page.getByTestId("booking-submit").click();

    // Confirmed page assertions
    await expect(page).toHaveURL(/\/booking\/confirmed$/);
    await expect(page.getByTestId("confirmed-ref")).toContainText("BAY4-");
    await expect(page.getByTestId("confirmed-total")).toContainText("₹1,597");

    const waHref = await page
      .getByTestId("confirm-whatsapp-link")
      .getAttribute("href");
    expect(waHref).toBeTruthy();
    const decoded = decodeURIComponent(waHref ?? "");
    expect(decoded).toContain("Ananya Rao");
    expect(decoded).toContain("9845012345");
    expect(decoded).toContain("VW Virtus GT");
    expect(decoded).toContain("Premium Detail");
    expect(decoded).toContain("Engine Bay Clean & Dress");
    expect(decoded).toContain(openIso);
    expect(decoded).toContain("9:00 AM");
    expect(decoded).toContain("1,597");
  });

  test("no horizontal overflow at 375px, 768px, and 1440px", async ({
    page,
  }) => {
    const widths = [375, 768, 1440];
    const routes = ["/", "/services", "/pricing", "/gallery", "/booking", "/contact"];

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(route);
        const overflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
          );
        });
        expect(overflow, `Overflow at ${width}px on ${route}`).toBe(false);
      }
    }
  });
});
