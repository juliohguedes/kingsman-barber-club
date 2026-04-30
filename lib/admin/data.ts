import { cache } from "react";
import { createClient } from "@supabase/supabase-js";

import { fallbackSettings, fallbackSiteContent } from "@/lib/admin/fallback";
import {
  getSupabaseAnonKey,
  getSupabaseUrl,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import type {
  BarberRow,
  GalleryRow,
  PublicSiteContent,
  ServiceRow,
  SiteSettingsRow,
  TestimonialRow,
} from "@/types/admin";

function createPublicClient() {
  return createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    auth: {
      persistSession: false,
    },
  });
}

function mapService(row: ServiceRow) {
  return {
    title: row.title,
    description: row.description,
    duration: row.duration,
    price: row.price,
    detail: row.detail,
  };
}

function mapBarber(row: BarberRow) {
  return {
    name: row.name,
    role: row.role,
    image: row.image_url,
    experience: row.experience,
    specialties: row.specialties,
    signature: row.signature,
  };
}

function mapGalleryItem(row: GalleryRow) {
  return {
    title: row.title,
    category: row.category,
    image: row.image_url,
    span: row.span === "default" ? undefined : row.span,
  };
}

function mapTestimonial(row: TestimonialRow) {
  return {
    name: row.name,
    role: row.role,
    quote: row.quote,
    rating: row.rating,
  };
}

function withFallback<Row, Item>(
  data: Row[] | null,
  mapper: (row: Row) => Item,
  fallback: Item[]
) {
  if (!data?.length) {
    return fallback;
  }

  const mapped = data.map(mapper);

  return mapped.length ? mapped : fallback;
}

function withSettingsFallback(settings: SiteSettingsRow | null) {
  if (!settings) {
    return fallbackSettings;
  }

  return {
    ...fallbackSettings,
    ...settings,
    phone: settings.phone || fallbackSettings.phone,
    whatsapp_number:
      settings.whatsapp_number || fallbackSettings.whatsapp_number,
    email: settings.email || fallbackSettings.email,
    address: settings.address || fallbackSettings.address,
    maps_url: settings.maps_url || fallbackSettings.maps_url,
    maps_embed_url: settings.maps_embed_url || fallbackSettings.maps_embed_url,
    hours_label: settings.hours_label || fallbackSettings.hours_label,
    meta_title: settings.meta_title || fallbackSettings.meta_title,
    meta_description:
      settings.meta_description || fallbackSettings.meta_description,
    meta_keywords: settings.meta_keywords || fallbackSettings.meta_keywords,
  };
}

export const getPublicSiteContent = cache(
  async (): Promise<PublicSiteContent> => {
    if (!isSupabaseConfigured()) {
      return fallbackSiteContent;
    }

    try {
      const supabase = createPublicClient();

      const [settings, services, barbers, gallery, testimonials] =
        await Promise.all([
          supabase
            .from("site_settings")
            .select("*")
            .eq("id", "singleton")
            .maybeSingle<SiteSettingsRow>(),
          supabase
            .from("services")
            .select("*")
            .eq("active", true)
            .order("display_order", { ascending: true })
            .returns<ServiceRow[]>(),
          supabase
            .from("barbers")
            .select("*")
            .eq("active", true)
            .order("display_order", { ascending: true })
            .returns<BarberRow[]>(),
          supabase
            .from("gallery_items")
            .select("*")
            .eq("active", true)
            .order("display_order", { ascending: true })
            .returns<GalleryRow[]>(),
          supabase
            .from("testimonials")
            .select("*")
            .eq("active", true)
            .order("display_order", { ascending: true })
            .returns<TestimonialRow[]>(),
        ]);

      return {
        settings: settings.error
          ? fallbackSettings
          : withSettingsFallback(settings.data),
        services: services.error
          ? fallbackSiteContent.services
          : withFallback(
              services.data,
              mapService,
              fallbackSiteContent.services
            ),
        barbers: barbers.error
          ? fallbackSiteContent.barbers
          : withFallback(barbers.data, mapBarber, fallbackSiteContent.barbers),
        galleryItems: gallery.error
          ? fallbackSiteContent.galleryItems
          : withFallback(
              gallery.data,
              mapGalleryItem,
              fallbackSiteContent.galleryItems
            ),
        testimonials: testimonials.error
          ? fallbackSiteContent.testimonials
          : withFallback(
              testimonials.data,
              mapTestimonial,
              fallbackSiteContent.testimonials
            ),
      };
    } catch {
      return fallbackSiteContent;
    }
  }
);
