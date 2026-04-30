import {
  AdminCard,
  AdminDangerButton,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import { deleteService, saveService } from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ServiceRow } from "@/types/admin";

export default async function AdminServicesPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true })
    .returns<ServiceRow[]>();
  const services = data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Cadastre, ordene e ative os serviços que aparecem no site e no fluxo de agendamento."
        eyebrow="Gestão de serviços"
        title="Menu comercial da barbearia."
      />

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1fr]">
        <ServiceForm />

        <div className="grid gap-4">
          {services.map((service) => (
            <ServiceForm key={service.id} service={service} />
          ))}
        </div>
      </div>
    </>
  );
}

function ServiceForm({ service }: { service?: ServiceRow }) {
  return (
    <AdminCard>
      <form action={saveService} className="grid gap-4">
        <input name="id" type="hidden" value={service?.id ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminInput
            defaultValue={service?.title}
            label="Nome do serviço"
            name="title"
            placeholder="Corte Premium"
            required
          />
          <AdminInput
            defaultValue={service?.price}
            label="Preço"
            name="price"
            placeholder="A partir de R$ 95"
          />
          <AdminInput
            defaultValue={service?.duration}
            label="Duração"
            name="duration"
            placeholder="45 min"
          />
          <AdminInput
            defaultValue={service?.display_order ?? 0}
            label="Ordem"
            name="display_order"
            type="number"
          />
        </div>
        <AdminInput
          defaultValue={service?.detail}
          label="Detalhe premium"
          name="detail"
          placeholder="Visagismo + acabamento em navalha"
        />
        <AdminInput
          defaultValue={service?.description}
          label="Descrição"
          name="description"
          required
          textarea
        />
        <label className="flex items-center gap-2 text-sm font-bold text-foreground">
          <input
            className="size-4 accent-primary"
            defaultChecked={service?.active ?? true}
            name="active"
            type="checkbox"
          />
          Serviço ativo no site
        </label>
        <div className="flex flex-wrap gap-3">
          <AdminSubmit>{service ? "Salvar serviço" : "Adicionar serviço"}</AdminSubmit>
        </div>
      </form>
      {service && (
        <form action={deleteService} className="mt-3">
          <input name="id" type="hidden" value={service.id} />
          <AdminDangerButton />
        </form>
      )}
    </AdminCard>
  );
}
