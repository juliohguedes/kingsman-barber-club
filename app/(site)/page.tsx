import type { Metadata } from "next";

import { LocalBusinessJsonLd } from "@/components/seo/local-business-json-ld";
import { getPublicSiteContent } from "@/lib/admin/data";
import { BarbersSection } from "@/sections/barbers-section";
import { BookingFlowSection } from "@/sections/booking-flow-section";
import { DifferentialsSection } from "@/sections/differentials-section";
import { FinalCtaSection } from "@/sections/final-cta-section";
import { GallerySection } from "@/sections/gallery-section";
import { HeroSection } from "@/sections/hero-section";
import { LocationSection } from "@/sections/location-section";
import { PremiumServicesSection } from "@/sections/premium-services-section";
import { TestimonialsSection } from "@/sections/testimonials-section";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteContent();
  const keywords = settings.meta_keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  return {
    title: settings.meta_title,
    description: settings.meta_description,
    keywords,
    openGraph: {
      title: settings.meta_title,
      description: settings.meta_description,
    },
    twitter: {
      title: settings.meta_title,
      description: settings.meta_description,
    },
  };
}

export default async function Home() {
  const content = await getPublicSiteContent();

  return (
    <>
      <LocalBusinessJsonLd content={content} />
      <HeroSection settings={content.settings} />
      <PremiumServicesSection services={content.services} />
      <BarbersSection barbers={content.barbers} />
      <BookingFlowSection
        barbers={content.barbers}
        services={content.services}
        settings={content.settings}
      />
      <GallerySection galleryItems={content.galleryItems} />
      <TestimonialsSection testimonials={content.testimonials} />
      <DifferentialsSection />
      <FinalCtaSection />
      <LocationSection settings={content.settings} />
    </>
  );
}
