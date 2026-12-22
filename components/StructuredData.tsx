import { site } from "@/lib/site";

/** LocalBusiness / EmploymentAgency data built only from the verified company details. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo.jpeg`,
    image: `${site.url}/images/logo.jpeg`,
    email: site.email,
    telephone: site.landline.tel,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressParts.street,
      addressLocality: site.addressParts.city,
      addressCountry: site.addressParts.country,
    },
    contactPoint: site.mobiles.map((m) => ({
      "@type": "ContactPoint",
      telephone: m.tel,
      contactType: "customer service",
      email: site.email,
      availableLanguage: ["English", "Nepali"],
    })),
    areaServed: { "@type": "Country", name: "Cyprus" },
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
