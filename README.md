# Bay 4 Auto Wash — Car Wash & Detailing Website

Production-ready Next.js (App Router, TypeScript, Tailwind CSS) website for a local car wash and detailing garage.

## Routes

- `/` — Main landing page with all studio sections and embedded booking flow
- `/services` — Dedicated directory of all 10 bay and doorstep services
- `/pricing` — Vehicle-tiered packages (`Hatchback`, `Sedan`, `SUV`, `Bike`), add-ons, and monthly bay pass
- `/gallery` — Interactive before/after drag comparisons and lighting/water specs
- `/booking` — Dedicated reservation calendar & form
- `/booking/confirmed` — Booking summary & pre-filled WhatsApp confirmation ticket
- `/contact` — Bay directions, Google Map, hours, and doorstep coverage zones

## Rebranding for a New Shop

All shop identity, pricing, schedules, and copy live in one config file:

- `src/config/business.ts`

Update these fields to rebrand in minutes:

- **Identity & location:** `name`, `legalName`, `tagline`, `area`, `city`, `address`, `landmark`, `phone`, `whatsappNumber`, `googleMapsEmbedUrl`, `googleReviewsUrl`, `socialLinks`.
- **Hours & closed days:** `hours.openHour`, `hours.closeHour`, `slotLengthMinutes`, and `closedDays` (JavaScript `Date.getDay()` indices, e.g. `[2]` for Tuesdays).
- **Services & pricing (₹ INR):** `services`, `packages` (per `hatchback` / `sedan` / `suv` / `bike`), `addOns`, `monthlyPlan`, `doorstepFee`, and `offers`.
- **Gallery & proof:** Replace images in `public/images/` (`hero-bay.jpg`, `before-paint.jpg`, `after-paint.jpg`, `before-interior.jpg`, `after-interior.jpg`).

## Connecting Google Calendar or a Backend

Booking state and submission live in `src/store/bookingStore.tsx` behind the `BookingBackendAdapter` interface:

- `getUnavailableSlots(dateISO)` — swap the deterministic slot helper for a Google Calendar FreeBusy query or API endpoint.
- `submitBooking(record)` — swap the local adapter for a Next.js Route Handler (`POST /api/bookings`) that creates a calendar event or stores the ticket in a database.

## Local Development & Verification

```bash
npm install
npm run dev
```

Build, lint, and end-to-end checks:

```bash
npm run lint
npm run build
npx playwright test
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or run `vercel` from the project root).
2. Import the project in the Vercel dashboard (Framework Preset: **Next.js** — zero custom build overrides needed).
3. Deploy. Every push to `main` builds and publishes automatically.
