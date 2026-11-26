import { absoluteUrl, site } from "@/config/site";
import { hasAddress, hasGeo, hasPhone, type Business } from "@/config/business";
import { STATIC_SERVICE_AREAS } from "@/config/service-areas";
import type { Faq } from "@/content/types";

const areasServed = () => STATIC_SERVICE_AREAS.map((a) => ({ "@type": "Place", name: a.area_name }));

/** LocalBusiness schema. Only includes configured fields - nothing invented, no ratings. */
export function localBusinessSchema(b: Business) {
  const a = b.address;
  const street = [a.doorNumber, a.street].filter(Boolean).join(", ");
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#business"),
    name: b.name,
    description: `LED, LCD, Smart, Android, OLED and QLED TV repair in ${site.primaryArea} and surrounding areas.`,
    url: site.url,
    image: b.logoUrl || absoluteUrl("/og-image.png"),
    logo: b.logoUrl || absoluteUrl("/brand/veenus-logo.png"),
    knowsAbout: [
      "TV repair",
      "LED TV repair",
      "Smart TV repair",
      "OLED TV repair",
      "QLED TV repair",
      "TV backlight repair",
      "TV motherboard repair",
      "TV screen repair",
      "Android TV repair",
      "LCD TV repair",
    ],
  };
  if (hasPhone(b)) {
    data.telephone = b.phoneSecondary ? [b.phone, b.phoneSecondary] : b.phone;
  }
  if (b.email) data.email = b.email;
  if (hasAddress(b) || a.city) {
    data.address = {
      "@type": "PostalAddress",
      ...(street ? { streetAddress: street } : {}),
      ...(a.locality ? { addressLocality: a.locality } : a.city ? { addressLocality: a.city } : {}),
      ...(a.city && a.locality ? { addressRegion: a.state || a.city } : a.state ? { addressRegion: a.state } : {}),
      ...(a.postcode ? { postalCode: a.postcode.replace(/^PIN\s*/i, "") } : {}),
      addressCountry: a.country,
    };
  }
  if (hasGeo(b)) data.geo = { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng };
  if (b.mapsUrl) {
    data.hasMap = b.mapsUrl;
  } else if (hasAddress(b)) {
    data.hasMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([street, a.locality, a.postcode, "India"].filter(Boolean).join(", "))}`;
  }
  data.areaServed = areasServed();
  // aggregateRating intentionally omitted. Never add ratings that are not real and verifiable.
  return data;
}

export function organizationSchema(b: Business) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: b.name,
    url: site.url,
    logo: b.logoUrl || absoluteUrl("/brand/veenus-logo.png"),
    ...(hasPhone(b) ? { contactPoint: { "@type": "ContactPoint", telephone: b.phone, contactType: "customer service", areaServed: "IN" } } : {}),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: absoluteUrl(path),
    provider: { "@id": absoluteUrl("/#business") },
    areaServed: areasServed(),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.href) })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function articleSchema(p: { title: string; description: string; path: string; date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    mainEntityOfPage: absoluteUrl(p.path),
    author: { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}
