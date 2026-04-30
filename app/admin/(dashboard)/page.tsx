import {
  CalendarCheck,
  GalleryHorizontalEnd,
  MessageSquareQuote,
  Scissors,
  UsersRound,
} from "lucide-react";

import { AdminCard, AdminPageHeader } from "@/components/admin/admin-page";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const statConfig = [
  { key: "services", label: "Serviços", icon: Scissors },
  { key: "barbers", label: "Profissionais", icon: UsersRound },
  { key: "gallery", label: "Fotos na galeria", icon: GalleryHorizontalEnd },
  { key: "appointments", label: "Pedidos", icon: CalendarCheck },
  { key: "testimonials", label: "Depoimentos", icon: MessageSquareQuote },
] as const;

export default async function AdminDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const [services, barbers, gallery, appointments, testimonials] =
    await Promise.all([
      supabase.from("services").select("id", { count: "exact", head: true }),
      supabase.from("barbers").select("id", { count: "exact", head: true }),
      supabase
        .from("gallery_items")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("appointments")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("testimonials")
        .select("id", { count: "exact", head: true }),
    ]);
  const counts = {
    services: services.count ?? 0,
    barbers: barbers.count ?? 0,
    gallery: gallery.count ?? 0,
    appointments: appointments.count ?? 0,
    testimonials: testimonials.count ?? 0,
  };

  return (
    <>
      <AdminPageHeader
        description="Visão executiva do conteúdo, agenda e presença digital da barbearia."
        eyebrow="Painel administrativo"
        title="Controle premium do site."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statConfig.map((stat) => (
          <AdminCard key={stat.key}>
            <stat.icon aria-hidden="true" className="size-5 text-primary" />
            <p className="mt-5 font-heading text-5xl font-semibold leading-none text-foreground">
              {counts[stat.key]}
            </p>
            <p className="mt-2 text-sm font-bold text-muted-foreground">
              {stat.label}
            </p>
          </AdminCard>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.75fr]">
        <AdminCard>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Operação
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-foreground">
            O dono edita o site sem tocar no código.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Serviços, equipe, portfólio, depoimentos, horários, SEO e
            configurações comerciais ficam centralizados em uma experiência
            protegida por login.
          </p>
        </AdminCard>

        <AdminCard>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Próximo passo
          </p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Após configurar o Supabase, crie o usuário no Auth e adicione o
            `user_id` na tabela `admin_users` para liberar acesso ao painel.
          </p>
        </AdminCard>
      </div>
    </>
  );
}
