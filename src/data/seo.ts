import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HairSalon", "BeautySalon"],
        "@id": `${siteOrigin}/#hairsalon`,
        name: BUSINESS.name,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        telephone: BUSINESS.phoneE164,
        priceRange: "$$",
        paymentAccepted: "Credit Card, Debit Card",
        founder: {
          "@type": "Person",
          name: BUSINESS.ownerName,
          jobTitle: "Owner & Master Stylist",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
            opens: "09:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "08:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "07:00",
            closes: "19:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible entrance",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible parking lot",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Onsite services",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Restroom",
            value: true,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#hairsalon` },
      },
    ],
  };
}
