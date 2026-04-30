import type {
  BarberProfile,
  GalleryItem,
  PremiumService,
  Testimonial,
} from "@/types/home";

export type AdminRow = {
  id: string;
  created_at?: string;
  updated_at?: string;
};

export type ServiceRow = AdminRow & {
  title: string;
  description: string;
  duration: string;
  price: string;
  detail: string;
  active: boolean;
  display_order: number;
};

export type BarberRow = AdminRow & {
  name: string;
  role: string;
  image_url: string;
  experience: string;
  specialties: string[];
  signature: string;
  active: boolean;
  display_order: number;
};

export type GalleryRow = AdminRow & {
  title: string;
  category: string;
  image_url: string;
  span: "wide" | "tall" | "default";
  active: boolean;
  display_order: number;
};

export type TestimonialRow = AdminRow & {
  name: string;
  role: string;
  quote: string;
  rating: string;
  active: boolean;
  display_order: number;
};

export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export type AppointmentRow = AdminRow & {
  customer_name: string;
  service: string;
  barber: string;
  desired_date: string;
  period: string;
  notes: string | null;
  status: AppointmentStatus;
};

export type BusinessHourRow = AdminRow & {
  weekday: number;
  day_label: string;
  is_open: boolean;
  opens_at: string | null;
  closes_at: string | null;
  break_start: string | null;
  break_end: string | null;
};

export type BlockedSlotRow = AdminRow & {
  title: string;
  blocked_date: string;
  starts_at: string | null;
  ends_at: string | null;
  reason: string | null;
};

export type SiteSettingsRow = {
  id: string;
  phone: string;
  whatsapp_number: string;
  email: string;
  address: string;
  maps_url: string;
  maps_embed_url: string;
  hours_label: string;
  instagram_url: string;
  facebook_url: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  updated_at?: string;
};

export type PublicSiteContent = {
  settings: SiteSettingsRow;
  services: PremiumService[];
  barbers: BarberProfile[];
  galleryItems: GalleryItem[];
  testimonials: Testimonial[];
};
