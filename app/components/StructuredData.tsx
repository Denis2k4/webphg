import { absoluteUrl, SITE_NAME, SITE_URL } from "../lib/seo";

export default function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "PHG Group",
        url: SITE_URL,
        logo: absoluteUrl("/favicon.ico"),
        email: "chairman@phuhogiagroup.com",
        telephone: "+84-24-3828-5599",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Số 6 Hồ Xuân Hương, phường Hai Bà Trưng",
          addressLocality: "Hà Nội",
          addressCountry: "VN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["vi", "en"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
