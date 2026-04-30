import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

import {
  getSupabaseAnonKey,
  getSupabaseUrl,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);

  if (!payload) {
    return NextResponse.json({ error: "Payload inválido." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    auth: {
      persistSession: false,
    },
  });

  const { error } = await supabase.from("appointments").insert({
    customer_name: String(payload.customer_name ?? "").trim(),
    service: String(payload.service ?? "").trim(),
    barber: String(payload.barber ?? "").trim(),
    desired_date: String(payload.desired_date ?? "").trim(),
    period: String(payload.period ?? "").trim(),
    notes: String(payload.notes ?? "").trim() || null,
    status: "pending",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
