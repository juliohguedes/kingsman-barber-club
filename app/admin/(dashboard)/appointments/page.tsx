import {
  AdminCard,
  AdminDangerButton,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import {
  deleteAppointment,
  updateAppointmentStatus,
} from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AppointmentRow, AppointmentStatus } from "@/types/admin";

const statusLabels: Record<AppointmentStatus, string> = {
  pending: "Pendente",
  confirmed: "Confirmado",
  cancelled: "Cancelado",
};

export default async function AdminAppointmentsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<AppointmentRow[]>();
  const appointments = data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Acompanhe pedidos gerados pelo formulário inteligente e atualize o status da conversa."
        eyebrow="Gestão de agendamentos"
        title="Pedidos recebidos."
      />

      <div className="grid gap-4">
        {appointments.length === 0 && (
          <AdminCard>
            <p className="text-sm text-muted-foreground">
              Nenhum pedido recebido ainda.
            </p>
          </AdminCard>
        )}

        {appointments.map((appointment) => (
          <AdminCard key={appointment.id}>
            <div className="grid gap-5 lg:grid-cols-[1fr_0.42fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-heading text-3xl font-semibold text-foreground">
                    {appointment.customer_name}
                  </h2>
                  <span className="rounded-lg border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    {statusLabels[appointment.status]}
                  </span>
                </div>
                <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <AppointmentInfo label="Serviço" value={appointment.service} />
                  <AppointmentInfo label="Barbeiro" value={appointment.barber} />
                  <AppointmentInfo
                    label="Data"
                    value={appointment.desired_date}
                  />
                  <AppointmentInfo label="Período" value={appointment.period} />
                </dl>
                {appointment.notes && (
                  <p className="mt-5 rounded-lg border border-border bg-black/24 p-4 text-sm leading-7 text-muted-foreground">
                    {appointment.notes}
                  </p>
                )}
              </div>

              <div className="grid gap-3 content-start">
                <form action={updateAppointmentStatus} className="grid gap-3">
                  <input name="id" type="hidden" value={appointment.id} />
                  <label className="grid gap-2 text-sm font-bold text-foreground">
                    Status
                    <select
                      className="h-11 rounded-lg border border-border bg-black/24 px-3 text-sm font-medium text-foreground outline-none"
                      defaultValue={appointment.status}
                      name="status"
                    >
                      <option value="pending">Pendente</option>
                      <option value="confirmed">Confirmado</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                  </label>
                  <AdminSubmit>Atualizar status</AdminSubmit>
                </form>
                <form action={deleteAppointment}>
                  <input name="id" type="hidden" value={appointment.id} />
                  <AdminDangerButton />
                </form>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>
    </>
  );
}

function AppointmentInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-black/24 p-3">
      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 font-bold text-foreground">{value}</dd>
    </div>
  );
}
