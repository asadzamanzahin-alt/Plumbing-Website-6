import { siteContent } from "@/content/site";

export function JsonLd({ includeFaq = false }: { includeFaq?: boolean }) {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: siteContent.brand.name,
    description: siteContent.seo.description,
    telephone: siteContent.brand.phoneE164,
    email: siteContent.brand.email,
    areaServed: siteContent.brand.areasServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Austin",
      addressRegion: "TX",
      addressCountry: "US",
    },
    priceRange: "$$",
  };

  const faqPage = includeFaq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: siteContent.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      {faqPage && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
        />
      )}
    </>
  );
}
