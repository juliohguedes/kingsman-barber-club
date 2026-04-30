import {
  AdminCard,
  AdminDangerButton,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import {
  deleteBlockedSlot,
  saveBlockedSlot,
  saveBusinessHour,
} from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { BlockedSlotRow, BusinessHourRow } from "@/types/admin";

export default async function AdminHoursPage() {
  const supabase = await createSupabaseServerClient();
  const [hoursResult, blockedSlotsResult] = await Promise.all([
      supabase
        .from("business_hours")
        .select("*")
        .order("weekday", { ascending: true })
        .returns<BusinessHourRow[]>(),
      supabase
        .from("blocked_slots")
        .select("*")
        .order("blocked_date", { ascending: true })
        .returns<BlockedSlotRow[]>(),
    ]);
  const hours = hoursResult.data ?? [];
  const blockedSlots = blockedSlotsResult.data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Defina dias de funcionamento, pausas, intervalos e bloqueios pontuais da agenda."
        eyebrow="Gestão de horários"
        title="Agenda operacional clara."
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_0.72fr]">
        <div className="grid gap-4">
          {hours.map((hour) => (
            <AdminCard key={hour.id}>
              <form
                action={saveBusinessHour}
                className="grid gap-4 lg:grid-cols-[1fr_repeat(4,0.8fr)_auto]"
              >
                <input name="id" type="hidden" value={hour.id} />
                <div>
                  <p className="font-heading text-2xl font-semibold text-foreground">
                    {hour.day_label}
                  </p>
                  <label className="mt-2 flex items-center gap-2 text-sm font-bold text-muted-foreground">
                    <input
                      className="size-4 accent-primary"
                      defaultChecked={hour.is_open}
                      name="is_open"
                      type="checkbox"
                    />
                    Aberto
                  </label>
                </div>
                <AdminInput
                  defaultValue={hour.opens_at ?? ""}
                  label="Abre"
                  name="opens_at"
                  type="time"
                />
                <AdminInput
                  defaultValue={hour.closes_at ?? ""}
                  label="Fecha"
                  name="closes_at"
                  type="time"
                />
                <AdminInput
                  defaultValue={hour.break_start ?? ""}
                  label="Pausa início"
                  name="break_start"
                  type="time"
                />
                <AdminInput
                  defaultValue={hour.break_end ?? ""}
                  label="Pausa fim"
                  name="break_end"
                  type="time"
                />
                <div className="self-end">
                  <AdminSubmit>Salvar</AdminSubmit>
                </div>
              </form>
            </AdminCard>
          ))}
        </div>

        <div className="grid gap-5 content-start">
          <AdminCard>
            <form action={saveBlockedSlot} className="grid gap-4">
              <h2 className="font-heading text-3xl font-semibold text-foreground">
                Bloquear horário
              </h2>
              <AdminInput label="Título" name="title" required />
              <AdminInput label="Data" name="blocked_date" required type="date" />
              <div className="grid gap-4 sm:grid-cols-2">
                <AdminInput label="Início" name="starts_at" type="time" />
                <AdminInput label="Fim" name="ends_at" type="time" />
              </div>
              <AdminInput label="Motivo" name="reason" textarea />
              <AdminSubmit>Adicionar bloqueio</AdminSubmit>
            </form>
          </AdminCard>

          {blockedSlots.map((slot) => (
            <AdminCard key={slot.id}>
              <p className="font-heading text-2xl font-semibold text-foreground">
                {slot.title}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {slot.blocked_date}
                {slot.starts_at ? `, ${slot.starts_at}` : ""}
                {slot.ends_at ? ` às ${slot.ends_at}` : ""}
              </p>
              {slot.reason && (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {slot.reason}
                </p>
              )}
              <form action={deleteBlockedSlot} className="mt-4">
                <input name="id" type="hidden" value={slot.id} />
                <AdminDangerButton />
              </form>
            </AdminCard>
          ))}
        </div>
      </div>
    </>
  );
}
