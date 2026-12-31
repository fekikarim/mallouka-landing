import { companyData } from "@/data/company";
import { SITE_ALTERNATE_NAME, SITE_NAME, SITE_URL } from "./constants";
import { localeUrl, shareImageUrl } from "./metadata";

/** Structured data for search engines: the site name and the business itself. */
export const businessSchema = (locale: string, description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "AutoRepair",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      description,
      url: localeUrl(locale),
      logo: `${SITE_URL}/icon.png`,
      image: shareImageUrl(locale),
      foundingDate: String(companyData.founded),
      telephone: companyData.phone,
      email: companyData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rue Ibn El Jazzar, Bhar Lazreg",
        addressLocality: "La Marsa",
        postalCode: "2046",
        addressCountry: "TN",
      },
      openingHours: ["Mo-Fr 08:30-17:30", "Sa 08:30-15:30"],
      sameAs: Object.values(companyData.socialMedia),
    },
  ],
});
