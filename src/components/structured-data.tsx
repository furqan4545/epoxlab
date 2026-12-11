import { COMPANY, LIVE_PRODUCTS, OPERATING_SYSTEM, STREET_ADDRESS, isFree } from "@/lib/company";

/**
 * JSON-LD for search engines and for the answer engines that increasingly sit in
 * front of them. A crawler that never renders our CSS should still come away
 * knowing who the legal entity is, what it sells, how it bills, and where to
 * write. Everything here is derived from company.ts, so it cannot drift from
 * what the page actually says.
 */
export function StructuredData() {
  const org = {
    "@type": "Organization",
    "@id": `${COMPANY.url}/#organization`,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: COMPANY.url,
    email: COMPANY.email,
    description: COMPANY.descriptionLong,
    foundingDate: COMPANY.founded,
    logo: {
      "@type": "ImageObject",
      url: `${COMPANY.url}/brand/epoxlab-icon-512.png`,
      width: 512,
      height: 512,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET_ADDRESS,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.region,
      postalCode: COMPANY.address.postal,
      addressCountry: "US",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: COMPANY.email,
      contactType: "customer support",
      availableLanguage: ["English"],
    },
    sameAs: [COMPANY.social.x, COMPANY.social.linkedin].filter(Boolean),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${COMPANY.url}/#website`,
    url: COMPANY.url,
    name: COMPANY.name,
    description: COMPANY.mission,
    publisher: { "@id": `${COMPANY.url}/#organization` },
    inLanguage: "en-US",
  };

  const catalogue = {
    "@type": "ItemList",
    "@id": `${COMPANY.url}/#products`,
    name: "Products built by Epoxlab",
    numberOfItems: LIVE_PRODUCTS.length,
    itemListElement: LIVE_PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: p.name,
        url: p.url,
        description: p.description,
        applicationCategory: p.category,
        operatingSystem: OPERATING_SYSTEM[p.delivery],
        creator: { "@id": `${COMPANY.url}/#organization` },
        offers: {
          "@type": "Offer",
          category: p.billing,
          ...(isFree(p) ? { price: "0", priceCurrency: "USD" } : {}),
          // Nothing to stock until it ships, so no availability is claimed.
          ...(p.status === "Live" ? { availability: "https://schema.org/InStock" } : {}),
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      // Values come from our own module, never from user input.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [org, website, catalogue],
        }),
      }}
    />
  );
}
