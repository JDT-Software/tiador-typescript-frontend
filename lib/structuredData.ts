import { SERVICES } from "./data";
import { CONTACTS, SITE, toInternational } from "./site";

/**
 * schema.org data for search engines. Built from the same constants the page
 * renders, so the two can't drift apart.
 *
 * The old site claimed an aggregateRating (4.9 from 47 reviews) that nothing
 * backs up; Google penalises unverifiable ratings, so it's left out. Add it
 * back only once there are real reviews on the page.
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    description: "Borehole drilling services across South Africa with over 23 years of experience.",
    url: `${SITE.url}/`,
    logo: `${SITE.url}/images/og-image.png`,
    image: `${SITE.url}/images/about-rig.jpg`,
    telephone: toInternational(CONTACTS[0].phone),
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mokopane",
      addressRegion: "Limpopo",
      addressCountry: "ZA",
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.latitude, longitude: SITE.geo.longitude },
    areaServed: { "@type": "Country", name: "South Africa" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SITE.hours.days,
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Drilling services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
      })),
    },
  };
}
