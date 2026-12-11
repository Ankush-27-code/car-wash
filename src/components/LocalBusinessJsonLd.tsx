import { businessConfig } from "@/config/business";

export function LocalBusinessJsonLd() {
  const lowestPrice = Math.min(...businessConfig.services.map((s) => s.fromPrice));
  const highestPrice = Math.max(...businessConfig.services.map((s) => s.fromPrice));

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: businessConfig.legalName,
    description: `${businessConfig.tagline}. Hand wash, interior steam cleaning, ceramic coating, and doorstep wash in ${businessConfig.area}, ${businessConfig.city}.`,
    url: businessConfig.siteUrl,
    telephone: businessConfig.phone,
    email: businessConfig.email,
    priceRange: `₹${lowestPrice} - ₹${highestPrice}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar",
      addressLocality: businessConfig.city,
      addressRegion: businessConfig.state,
      postalCode: businessConfig.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: `${String(businessConfig.hours.openHour).padStart(2, "0")}:00`,
        closes: `${String(businessConfig.hours.closeHour).padStart(2, "0")}:00`,
      },
    ],
    sameAs: businessConfig.socialLinks.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
