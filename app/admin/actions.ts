"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/admin/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  isSupabaseConfigured,
  siteAssetsBucket,
} from "@/lib/supabase/config";

export type AdminActionState = {
  error?: string;
  success?: string;
};

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function integer(formData: FormData, key: string) {
  const value = Number(text(formData, key));

  return Number.isFinite(value) ? value : 0;
}

function checkbox(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function optionalTime(formData: FormData, key: string) {
  const value = text(formData, key);

  return value || null;
}

function specialtiesFromForm(formData: FormData) {
  return text(formData, "specialties")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function uploadImage(formData: FormData, field: string, folder: string) {
  const file = formData.get(field);

  if (!(file instanceof File) || file.size === 0) {
    return text(formData, `${field}_current`);
  }

  const supabase = await createSupabaseServerClient();
  const extension = file.name.split(".").pop() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from(siteAssetsBucket)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(siteAssetsBucket).getPublicUrl(path);

  return data.publicUrl;
}

export async function loginAdminAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Configure NEXT_PUBLIC_SUPABASE_URL e cole a Publishable key do Supabase em NEXT_PUBLIC_SUPABASE_ANON_KEY para ativar o login.",
    };
  }

  const email = text(formData, "email");
  const password = text(formData, "password");

  if (!email || !password) {
    return { error: "Informe e-mail e senha para acessar o painel." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: "Credenciais inválidas." };
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (!admin) {
    await supabase.auth.signOut();
    return { error: "Este usuário não possui permissão administrativa." };
  }

  redirect("/admin");
}

export async function logoutAdminAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveService(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const id = text(formData, "id");
  const payload = {
    title: text(formData, "title"),
    description: text(formData, "description"),
    duration: text(formData, "duration"),
    price: text(formData, "price"),
    detail: text(formData, "detail"),
    active: checkbox(formData, "active"),
    display_order: integer(formData, "display_order"),
  };

  if (id) {
    await supabase.from("services").update(payload).eq("id", id).throwOnError();
  } else {
    await supabase.from("services").insert(payload).throwOnError();
  }

  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function deleteService(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("services").delete().eq("id", text(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function saveBarber(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const id = text(formData, "id");
  const imageUrl = await uploadImage(formData, "image", "barbers");
  const payload = {
    name: text(formData, "name"),
    role: text(formData, "role"),
    image_url: imageUrl,
    experience: text(formData, "experience"),
    specialties: specialtiesFromForm(formData),
    signature: text(formData, "signature"),
    active: checkbox(formData, "active"),
    display_order: integer(formData, "display_order"),
  };

  if (id) {
    await supabase.from("barbers").update(payload).eq("id", id).throwOnError();
  } else {
    await supabase.from("barbers").insert(payload).throwOnError();
  }

  revalidatePath("/");
  revalidatePath("/admin/team");
}

export async function deleteBarber(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("barbers").delete().eq("id", text(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin/team");
}

export async function saveGalleryItem(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const id = text(formData, "id");
  const imageUrl = await uploadImage(formData, "image", "gallery");
  const payload = {
    title: text(formData, "title"),
    category: text(formData, "category"),
    image_url: imageUrl,
    span: text(formData, "span") || "default",
    active: checkbox(formData, "active"),
    display_order: integer(formData, "display_order"),
  };

  if (id) {
    await supabase
      .from("gallery_items")
      .update(payload)
      .eq("id", id)
      .throwOnError();
  } else {
    await supabase.from("gallery_items").insert(payload).throwOnError();
  }

  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function deleteGalleryItem(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("gallery_items").delete().eq("id", text(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function saveTestimonial(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  const id = text(formData, "id");
  const payload = {
    name: text(formData, "name"),
    role: text(formData, "role"),
    quote: text(formData, "quote"),
    rating: text(formData, "rating") || "5.0",
    active: checkbox(formData, "active"),
    display_order: integer(formData, "display_order"),
  };

  if (id) {
    await supabase
      .from("testimonials")
      .update(payload)
      .eq("id", id)
      .throwOnError();
  } else {
    await supabase.from("testimonials").insert(payload).throwOnError();
  }

  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("testimonials").delete().eq("id", text(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
}

export async function updateAppointmentStatus(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase
    .from("appointments")
    .update({ status: text(formData, "status") })
    .eq("id", text(formData, "id"))
    .throwOnError();
  revalidatePath("/admin/appointments");
}

export async function deleteAppointment(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("appointments").delete().eq("id", text(formData, "id"));
  revalidatePath("/admin/appointments");
}

export async function saveBusinessHour(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase
    .from("business_hours")
    .update({
      is_open: checkbox(formData, "is_open"),
      opens_at: optionalTime(formData, "opens_at"),
      closes_at: optionalTime(formData, "closes_at"),
      break_start: optionalTime(formData, "break_start"),
      break_end: optionalTime(formData, "break_end"),
    })
    .eq("id", text(formData, "id"))
    .throwOnError();
  revalidatePath("/");
  revalidatePath("/admin/hours");
}

export async function saveBlockedSlot(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase
    .from("blocked_slots")
    .insert({
      title: text(formData, "title"),
      blocked_date: text(formData, "blocked_date"),
      starts_at: optionalTime(formData, "starts_at"),
      ends_at: optionalTime(formData, "ends_at"),
      reason: text(formData, "reason") || null,
    })
    .throwOnError();
  revalidatePath("/admin/hours");
}

export async function deleteBlockedSlot(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase.from("blocked_slots").delete().eq("id", text(formData, "id"));
  revalidatePath("/admin/hours");
}

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const supabase = await createSupabaseServerClient();
  await supabase
    .from("site_settings")
    .upsert({
      id: "singleton",
      phone: text(formData, "phone"),
      whatsapp_number: text(formData, "whatsapp_number"),
      email: text(formData, "email"),
      address: text(formData, "address"),
      maps_url: text(formData, "maps_url"),
      maps_embed_url: text(formData, "maps_embed_url"),
      hours_label: text(formData, "hours_label"),
      instagram_url: text(formData, "instagram_url"),
      facebook_url: text(formData, "facebook_url"),
      meta_title: text(formData, "meta_title"),
      meta_description: text(formData, "meta_description"),
      meta_keywords: text(formData, "meta_keywords"),
    })
    .throwOnError();

  revalidatePath("/");
  revalidatePath("/admin/settings");
}
