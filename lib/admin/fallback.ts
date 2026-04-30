import { siteConfig } from "@/constants/site";
import {
  barbers,
  galleryItems,
  premiumServices,
  testimonials,
} from "@/constants/home";
import type { PublicSiteContent, SiteSettingsRow } from "@/types/admin";

export const fallbackSettings: SiteSettingsRow = {
  id: "singleton",
  phone: "",
  whatsapp_number: siteConfig.whatsappNumber,
  email: siteConfig.email,
  address: siteConfig.address,
  maps_url: siteConfig.mapsUrl,
  maps_embed_url: siteConfig.mapsEmbedUrl,
  hours_label: siteConfig.hours,
  instagram_url: "",
  facebook_url: "",
  meta_title: `${siteConfig.name} | Barbearia premium em São Paulo`,
  meta_description: siteConfig.displayDescription,
  meta_keywords:
    "barbearia premium, barbearia em São Paulo, corte masculino, barba, agendamento WhatsApp",
};

export const fallbackSiteContent: PublicSiteContent = {
  settings: fallbackSettings,
  services: premiumServices,
  barbers,
  galleryItems,
  testimonials,
};
