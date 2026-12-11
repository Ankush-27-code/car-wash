export type VehicleType = "hatchback" | "sedan" | "suv" | "bike";

export type PackageTier = "basic" | "premium" | "ultimate";

export type ServiceMode = "shop" | "doorstep";

export type ServiceIconKey =
  | "droplets"
  | "armchair"
  | "layers"
  | "cloudRain"
  | "disc"
  | "shieldCheck"
  | "cog"
  | "wind"
  | "shield"
  | "mapPin";

export interface ServiceItem {
  id: string;
  name: string;
  icon: ServiceIconKey;
  description: string;
  duration: string;
  fromPrice: number;
  category: "Wash" | "Protection" | "Deep Care";
}

export interface PackageOption {
  tier: PackageTier;
  name: string;
  tagline: string;
  mostPopular?: boolean;
  prices: Record<VehicleType, number>;
  durations: Record<VehicleType, string>;
  includes: string[];
}

export interface AddOnItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
}

export interface MonthlyPlan {
  id: string;
  name: string;
  washesPerMonth: number;
  prices: Record<VehicleType, number>;
  savingsNote: string;
  perks: string[];
}

export interface OfferItem {
  id: string;
  code: string;
  title: string;
  detail: string;
  validNote: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  vehicle: string;
  service: string;
  rating: number;
  date: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BeforeAfterItem {
  id: string;
  label: string;
  vehicle: string;
  workDone: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
}

export const VEHICLE_LABELS: Record<VehicleType, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  suv: "SUV",
  bike: "Bike",
};

export const VEHICLE_EXAMPLES: Record<VehicleType, string> = {
  hatchback: "Swift, i20, Baleno, Polo",
  sedan: "City, Virtus, Verna, Slavia",
  suv: "Creta, Seltos, XUV700, Fortuner",
  bike: "Classic 350, Duke, Activa, Speed 400",
};

export const businessConfig = {
  name: "Bay 4 Auto Wash",
  legalName: "Bay 4 Auto Wash & Detail Studio",
  tagline: "Proper hand wash and ceramic care in Indiranagar",
  area: "Indiranagar",
  city: "Bengaluru",
  state: "Karnataka",
  postalCode: "560038",
  address: "No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
  shortAddress: "42, 12th Main Rd, Indiranagar",
  landmark: "Opposite 12th Main Park, 150m off 100 Feet Road",
  phone: "+91 80 4123 7890",
  phoneHref: "+918041237890",
  whatsappNumber: "919845012345",
  whatsappDisplay: "+91 98450 12345",
  email: "bookings@bay4autowash.in",
  siteUrl: "https://bay4autowash.in",
  hours: {
    openHour: 8,
    closeHour: 20,
    summary: "Mon, Wed–Sun: 8:00 AM – 8:00 PM",
    closedSummary: "Closed Tuesdays for bay calibration & water filter backwash",
  },
  // JavaScript Date.getDay(): 0 = Sunday, 1 = Monday, 2 = Tuesday, ...
  closedDays: [2] as number[],
  closedDayNames: ["Tuesday"],
  slotLengthMinutes: 60,
  doorstepFee: 149,
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=12th+Main+Road+Indiranagar+Bengaluru+560038&output=embed",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru+Car+Wash",
  socialLinks: [
    { label: "Instagram", handle: "@bay4autowash", href: "https://instagram.com" },
    { label: "Facebook", handle: "Bay 4 Indiranagar", href: "https://facebook.com" },
    { label: "YouTube", handle: "Bay 4 Workshop", href: "https://youtube.com" },
  ],
  hero: {
    bayTag: "Bay 4 · 12th Main, Indiranagar",
    headline: "Proper hand wash and ceramic care in Indiranagar",
    subheading:
      "Hatchback full wash in 40 minutes with RO-filtered soft water and fresh microfibers. Pull into our Indiranagar bay or book our doorstep van.",
    primaryCta: "Book a Wash",
    secondaryCta: "WhatsApp Us",
    image: "/images/hero-bay.jpg",
    imageAlt:
      "Dark grey hatchback freshly washed with water beads on the hood inside the Bay 4 detailing bay",
    trustStats: [
      { value: "40 min", label: "Hatchback turnaround" },
      { value: "4.9 / 5", label: "410 Google reviews" },
      { value: "RO soft water", label: "Zero hard-water spots" },
    ],
  },
  services: [
    {
      id: "exterior-wash",
      name: "Exterior Wash",
      icon: "droplets",
      description:
        "pH-neutral snow foam pre-soak, two-bucket hand mitt wash, wheel barrel rinse, and blower dry.",
      duration: "35 min",
      fromPrice: 449,
      category: "Wash",
    },
    {
      id: "interior-cleaning",
      name: "Interior Cleaning",
      icon: "armchair",
      description:
        "Deep crevice vacuuming, mat scrub, dashboard and door-card matte wipe, and streak-free glass.",
      duration: "45 min",
      fromPrice: 549,
      category: "Wash",
    },
    {
      id: "combo",
      name: "Combo Wash",
      icon: "layers",
      description:
        "Complete exterior foam wash paired with full cabin vacuum, trim dressing, and tyre satin.",
      duration: "60 min",
      fromPrice: 799,
      category: "Wash",
    },
    {
      id: "foam-wash",
      name: "Foam Wash",
      icon: "cloudRain",
      description:
        "Thick high-cling snow foam blanket to lift Bengaluru traffic grime before any mitt touches paint.",
      duration: "40 min",
      fromPrice: 499,
      category: "Wash",
    },
    {
      id: "wax-polish",
      name: "Wax & Polish",
      icon: "disc",
      description:
        "Single-step glaze polish and hand-applied carnauba wax for 60 days of warm gloss and rain beading.",
      duration: "90 min",
      fromPrice: 1299,
      category: "Protection",
    },
    {
      id: "ceramic-coating",
      name: "Ceramic Coating",
      icon: "shieldCheck",
      description:
        "Two-stage swirl correction followed by 9H SiO2 ceramic bond in our dust-controlled bay.",
      duration: "6 hrs",
      fromPrice: 8999,
      category: "Protection",
    },
    {
      id: "engine-bay",
      name: "Engine Bay",
      icon: "cog",
      description:
        "Low-pressure citrus degrease, covered sensor rinse, compressed air dry, and non-greasy hose dressing.",
      duration: "30 min",
      fromPrice: 399,
      category: "Deep Care",
    },
    {
      id: "seat-shampoo",
      name: "Seat Shampoo",
      icon: "wind",
      description:
        "Hot-water extraction for fabric seats or pH-balanced lanolin conditioning for leather upholstery.",
      duration: "90 min",
      fromPrice: 999,
      category: "Deep Care",
    },
    {
      id: "underbody-anti-rust",
      name: "Underbody & Anti-Rust",
      icon: "shield",
      description:
        "High-pressure chassis flush to clear monsoon slush, plus rubberized underbody protection coat.",
      duration: "45 min",
      fromPrice: 699,
      category: "Deep Care",
    },
    {
      id: "doorstep-wash",
      name: "Doorstep Wash",
      icon: "mapPin",
      description:
        "Our self-contained van carries RO water and battery pressure washers straight to your basement or driveway.",
      duration: "50 min",
      fromPrice: 649,
      category: "Wash",
    },
  ] as ServiceItem[],
  packages: [
    {
      tier: "basic",
      name: "Basic Wash",
      tagline: "Quick weekly reset for daily commuters",
      prices: {
        hatchback: 499,
        sedan: 599,
        suv: 699,
        bike: 249,
      },
      durations: {
        hatchback: "40 min",
        sedan: "45 min",
        suv: "55 min",
        bike: "25 min",
      },
      includes: [
        "RO soft-water rinse & pH-neutral snow foam",
        "Two-bucket microfiber mitt wash",
        "Wheel arch & alloy brush scrub",
        "Interior dry vacuum & footwell mats",
        "Compressed air dry & lint-free towel wipe",
      ],
    },
    {
      tier: "premium",
      name: "Premium Detail",
      tagline: "Inside-out reset with spray sealant",
      mostPopular: true,
      prices: {
        hatchback: 899,
        sedan: 1049,
        suv: 1249,
        bike: 449,
      },
      durations: {
        hatchback: "65 min",
        sedan: "75 min",
        suv: "90 min",
        bike: "40 min",
      },
      includes: [
        "Everything in Basic Wash",
        "Iron & bug-splatter decontamination",
        "Deep cabin vacuum, AC vents & console steam",
        "Non-greasy satin dressing for dash & tyres",
        "30-day SiO2 hydrophobic spray sealant",
      ],
    },
    {
      tier: "ultimate",
      name: "Ultimate Protection",
      tagline: "Deep stain pull, underbody & carnauba wax",
      prices: {
        hatchback: 1699,
        sedan: 1999,
        suv: 2399,
        bike: 849,
      },
      durations: {
        hatchback: "110 min",
        sedan: "120 min",
        suv: "140 min",
        bike: "65 min",
      },
      includes: [
        "Everything in Premium Detail",
        "High-pressure underbody & wheel-well flush",
        "Engine bay citrus clean & satin dressing",
        "Hand-applied carnauba wax & glass repellent",
        "Free doorstep pickup/drop within 3 km",
      ],
    },
  ] as PackageOption[],
  addOns: [
    {
      id: "addon-engine",
      name: "Engine Bay Clean & Dress",
      description: "Sensors masked, degreased and dried with warm air.",
      duration: "30 min",
      price: 399,
    },
    {
      id: "addon-underbody",
      name: "Underbody Flush & Anti-Rust",
      description: "Clears mud buildup and coats exposed chassis welds.",
      duration: "45 min",
      price: 699,
    },
    {
      id: "addon-seat-shampoo",
      name: "Seat Shampoo & Extraction",
      description: "Removes coffee, sweat and monsoon dampness from seats.",
      duration: "60 min",
      price: 999,
    },
    {
      id: "addon-headlight",
      name: "Headlight Oxidation Restore",
      description: "Wet-sand, compound and UV clear seal for cloudy lenses.",
      duration: "40 min",
      price: 499,
    },
    {
      id: "addon-windshield",
      name: "Windshield Rain Repellent",
      description: "Hydrophobic glass coat for clearer monsoon night driving.",
      duration: "20 min",
      price: 349,
    },
    {
      id: "addon-ac-sanitize",
      name: "AC Vent Steam Sanitize",
      description: "Dry steam flush to clear musty cabin smell.",
      duration: "20 min",
      price: 299,
    },
  ] as AddOnItem[],
  monthlyPlan: {
    id: "monthly-pass",
    name: "Monthly 4-Wash Bay Pass",
    washesPerMonth: 4,
    prices: {
      hatchback: 1699,
      sedan: 2099,
      suv: 2499,
      bike: 849,
    },
    savingsNote: "Save 15% over single washes, valid any open day",
    perks: [
      "3 Basic Washes + 1 Premium Detail every 30 days",
      "Zero doorstep fee on one home visit per month",
      "Priority morning bay slots before 10:30 AM",
      "Unused wash rolls over by 7 days",
    ],
  } as MonthlyPlan,
  offers: [
    {
      id: "morning-slot",
      code: "EARLYBAY",
      title: "₹150 off 8:00 AM & 9:00 AM slots",
      detail: "Applies automatically on weekday morning Combo or Premium bookings.",
      validNote: "Mon, Wed–Fri",
    },
    {
      id: "ceramic-check",
      code: "TOPUP1",
      title: "Free 6-month ceramic inspection",
      detail: "Includes pH-neutral decontamination wash for coated cars.",
      validNote: "For Bay 4 ceramic clients",
    },
    {
      id: "two-cars",
      code: "GARAGE2",
      title: "10% off second vehicle at doorstep",
      detail: "Book two cars or a car + bike in one apartment visit.",
      validNote: "Within 5 km of 12th Main",
    },
  ] as OfferItem[],
  howItWorks: [
    {
      step: "01",
      title: "Pick vehicle, package, and time",
      detail:
        "Choose Hatchback, Sedan, SUV, or Bike, pick an open 1-hour slot, and decide between our bay or doorstep van.",
    },
    {
      step: "02",
      title: "Pull in or hand over the keys",
      detail:
        "Our bay sits right off 12th Main with shaded waiting benches and filter coffee. At your apartment, our van brings its own water.",
    },
    {
      step: "03",
      title: "Two-bucket wash & timed detail",
      detail:
        "Fresh microfibers per panel, RO soft water under 60 ppm TDS, and separate wheel brushes so brake dust never touches paint.",
    },
    {
      step: "04",
      title: "Walkaround check & pay",
      detail:
        "Inspect glass, alloys, and cabin under bay lights before paying by UPI, card, or cash.",
    },
  ],
  whyChooseUs: [
    {
      title: "RO-filtered soft water under 60 ppm",
      detail:
        "Borewell water around Bengaluru leaves chalky rings on dark paint. Every rinse runs through our 1,000-litre RO tank.",
      metric: "< 60 ppm TDS",
    },
    {
      title: "Fresh microfiber stack per vehicle",
      detail:
        "Color-coded towels separate lower rockers, glass, and cabin plastics. No dirty chamois dragged from car to car.",
      metric: "8 fresh cloths",
    },
    {
      title: "Timed bays, not guesswork",
      detail:
        "A Hatchback Basic Wash takes 40 minutes by the wall clock. We text you on WhatsApp the minute the drying blower shuts off.",
      metric: "40 min target",
    },
    {
      title: "Dedicated bike & SUV wash ramps",
      detail:
        "Two-wheelers get a low-pressure chain-safe rinse and blow-dry so switches never short, while SUVs get full roof-rail step platforms.",
      metric: "4 vehicle bays",
    },
  ],
  beforeAfterItems: [
    {
      id: "paint-correction",
      label: "Exterior Paint & Swirls",
      vehicle: "2022 VW Polo GT (Carbon Steel)",
      workDone: "Two-stage polish + 9H ceramic coat",
      beforeImage: "/images/before-paint.jpg",
      afterImage: "/images/after-paint.jpg",
      beforeAlt:
        "Car hood covered in road dust, water spots, and fine swirl marks before detailing",
      afterAlt:
        "Same car hood after polish and ceramic coating with mirror workshop reflections",
      beforeLabel: "Before · Road film & swirls",
      afterLabel: "After · Polished & ceramic sealed",
    },
    {
      id: "interior-restore",
      label: "Cabin Steam & Extraction",
      vehicle: "2021 Hyundai Creta (Black Interior)",
      workDone: "Seat shampoo + steam + matte dressing",
      beforeImage: "/images/before-interior.jpg",
      afterImage: "/images/after-interior.jpg",
      beforeAlt:
        "Car front cabin with dusty floor mats, smudged console, and stained seat before cleaning",
      afterAlt:
        "Same car front cabin after deep steam extraction and matte trim finish",
      beforeLabel: "Before · Dust & muddy mats",
      afterLabel: "After · Extracted & matte trim",
    },
  ] as BeforeAfterItem[],
  reviews: [
    {
      id: "rev-1",
      author: "Karthik Subramanian",
      vehicle: "Honda City ZX",
      service: "Premium Detail",
      rating: 5,
      date: "2 weeks ago",
      quote:
        "Booked the 9 AM Saturday slot. In at 9:00, out at 10:12 with zero water streaks on the black windshield trim. They even wiped the boot seal.",
    },
    {
      id: "rev-2",
      author: "Meera Nair",
      vehicle: "Hyundai i20",
      service: "Seat Shampoo + Combo",
      rating: 5,
      date: "1 month ago",
      quote:
        "Pulled out a three-week-old filter coffee stain from the passenger seat without soaking the foam. Seats were dry by evening.",
    },
    {
      id: "rev-3",
      author: "Rohan Deshmukh",
      vehicle: "Mahindra XUV700",
      service: "Doorstep Wash",
      rating: 5,
      date: "3 weeks ago",
      quote:
        "Their van came to our Domlur basement with its own water and quiet battery washer. Neat work and no puddle left behind for security to complain about.",
    },
    {
      id: "rev-4",
      author: "Arjun Shetty",
      vehicle: "Triumph Speed 400",
      service: "Bike Premium Wash",
      rating: 5,
      date: "1 week ago",
      quote:
        "Most places blast pressure water straight into the chain and console. Here they masked the cluster, brushed the fins properly, and dried every bolt.",
    },
  ] as ReviewItem[],
  faqs: [
    {
      id: "faq-duration",
      question: "How long does a wash or detailing package take?",
      answer:
        "A Basic Wash takes 40 minutes for a hatchback, 45 minutes for a sedan, 55 minutes for an SUV, and 25 minutes for a bike. Premium Detail runs 65–90 minutes. Ceramic Coating requires keeping the car in our dust-free curing bay for 6 hours.",
    },
    {
      id: "faq-doorstep",
      question: "How does doorstep service work in Bengaluru apartments?",
      answer:
        "Our service van carries its own 250-litre RO soft-water tank, cordless pressure washer, and wet-dry vacuum. We only need permission from your society security and enough room around the parked vehicle to open all doors. We cover Indiranagar, Domlur, Koramangala, Ulsoor, and CV Raman Nagar.",
    },
    {
      id: "faq-products",
      question: "What wash chemicals and towels do you use?",
      answer:
        "We use pH-neutral snow foam (safe for existing waxes and ceramic coats), Koch-Chemie and Meguiar's interior cleaners with a dry satin finish—never sticky silicone polish—and fresh 400 GSM microfibers rotated per car.",
    },
    {
      id: "faq-cancel",
      question: "What is your rescheduling or cancellation policy?",
      answer:
        "You can reschedule or cancel free of charge up to 2 hours before your slot by replying on WhatsApp or calling our bay desk. No advance payment is required to hold a slot.",
    },
    {
      id: "faq-payment",
      question: "Which payment methods do you accept?",
      answer:
        "Pay after inspecting the vehicle at walkaround via UPI (GPay, PhonePe, Paytm), credit/debit card, or cash. GST invoice is shared on WhatsApp immediately.",
    },
  ] as FaqItem[],
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getSlotTimes(): string[] {
  const { openHour, closeHour } = businessConfig.hours;
  const slots: string[] = [];
  for (let h = openHour; h < closeHour; h += 1) {
    const hourStr = String(h).padStart(2, "0");
    slots.push(`${hourStr}:00`);
  }
  return slots;
}

export function formatSlotLabel(slot24: string): string {
  const [hStr, mStr] = slot24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

export function isDateClosed(date: Date): boolean {
  return businessConfig.closedDays.includes(date.getDay());
}

/**
 * Deterministic unavailable slots per date so users can see occupied vs open bays
 * without external API latency; easily replaced by Google Calendar availability.
 */
export function getUnavailableSlotsForDate(
  dateISO: string,
  todayISO = "",
  currentHour = -1,
): string[] {
  if (!dateISO) return [];
  const parsed = new Date(`${dateISO}T12:00:00`);
  if (Number.isNaN(parsed.getTime()) || isDateClosed(parsed)) {
    return getSlotTimes();
  }
  const dayOfMonth = parsed.getDate();
  const baseUnavailable = ["13:00"];
  if (dayOfMonth % 2 === 0) {
    baseUnavailable.push("10:00", "17:00");
  } else {
    baseUnavailable.push("11:00", "18:00");
  }
  // If booking for today on the client, disable slots that have already passed
  if (todayISO && dateISO === todayISO && currentHour >= 0) {
    for (const slot of getSlotTimes()) {
      const slotHour = Number(slot.split(":")[0]);
      if (slotHour <= currentHour && !baseUnavailable.includes(slot)) {
        baseUnavailable.push(slot);
      }
    }
  }
  return baseUnavailable;
}

export function toLocalDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getNextOpenDateISO(
  fromDate: Date,
  todayISO = "",
  currentHour = -1,
): string {
  const cursor = new Date(
    fromDate.getFullYear(),
    fromDate.getMonth(),
    fromDate.getDate(),
  );
  for (let i = 0; i < 14; i += 1) {
    const iso = toLocalDateISO(cursor);
    if (!isDateClosed(cursor)) {
      const unavailable = getUnavailableSlotsForDate(
        iso,
        todayISO,
        currentHour,
      );
      const allSlots = getSlotTimes();
      if (unavailable.length < allSlots.length) {
        return iso;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return toLocalDateISO(fromDate);
}
