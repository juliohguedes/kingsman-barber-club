import { bookingServices } from "@/constants/booking";
import { siteConfig } from "@/constants/site";
import { fallbackSiteContent } from "@/lib/admin/fallback";
import type { PublicSiteContent } from "@/types/admin";

type LocalBusinessJsonLdProps = {
  content?: PublicSiteContent;
};

export function LocalBusinessJsonLd({
  content = fallbackSiteContent,
}: LocalBusinessJsonLdProps) {
  const settings = content.settings;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    description: settings.meta_description || siteConfig.description,
    telephone: `+${settings.whatsapp_number.replace(/\D/g, "")}`,
    email: settings.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "São Paulo",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços Kingsman Barber Club",
      itemListElement: (content.services.length ? content.services : bookingServices).map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "label" in service ? service.label : service.title,
          description: service.detail,
        },
      })),
    },
  };

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
