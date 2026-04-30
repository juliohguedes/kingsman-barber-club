import Image from "next/image";

import {
  AdminCard,
  AdminDangerButton,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import { deleteBarber, saveBarber } from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { BarberRow } from "@/types/admin";

export default async function AdminTeamPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("barbers")
    .select("*")
    .order("display_order", { ascending: true })
    .returns<BarberRow[]>();
  const barbers = data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Gerencie profissionais, especialidades, assinatura de atendimento e fotos usadas no site."
        eyebrow="Gestão da equipe"
        title="Profissionais com autoridade."
      />

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1fr]">
        <BarberForm />

        <div className="grid gap-4">
          {barbers.map((barber) => (
            <BarberForm barber={barber} key={barber.id} />
          ))}
        </div>
      </div>
    </>
  );
}

function BarberForm({ barber }: { barber?: BarberRow }) {
  return (
    <AdminCard>
      {barber?.image_url && (
        <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-lg border border-border bg-black/30">
          <Image
            alt={barber.name}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 40vw, 100vw"
            src={barber.image_url}
          />
        </div>
      )}
      <form
        action={saveBarber}
        className="grid gap-4"
        encType="multipart/form-data"
      >
        <input name="id" type="hidden" value={barber?.id ?? ""} />
        <input name="image_current" type="hidden" value={barber?.image_url ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminInput
            defaultValue={barber?.name}
            label="Nome"
            name="name"
            placeholder="Rafael Costa"
            required
          />
          <AdminInput
            defaultValue={barber?.role}
            label="Cargo"
            name="role"
            placeholder="Master barber"
          />
          <AdminInput
            defaultValue={barber?.experience}
            label="Experiência"
            name="experience"
            placeholder="12 anos"
          />
          <AdminInput
            defaultValue={barber?.display_order ?? 0}
            label="Ordem"
            name="display_order"
            type="number"
          />
        </div>
        <AdminInput
          defaultValue={barber?.specialties.join(", ")}
          label="Especialidades"
          name="specialties"
          placeholder="Visagismo masculino, Corte clássico"
        />
        <AdminInput
          defaultValue={barber?.signature}
          label="Assinatura profissional"
          name="signature"
          textarea
        />
        <AdminInput
          accept="image/*"
          label="Foto"
          name="image"
          required={!barber}
          type="file"
        />
        <label className="flex items-center gap-2 text-sm font-bold text-foreground">
          <input
            className="size-4 accent-primary"
            defaultChecked={barber?.active ?? true}
            name="active"
            type="checkbox"
          />
          Profissional ativo
        </label>
        <AdminSubmit>
          {barber ? "Salvar profissional" : "Adicionar profissional"}
        </AdminSubmit>
      </form>
      {barber && (
        <form action={deleteBarber} className="mt-3">
          <input name="id" type="hidden" value={barber.id} />
          <AdminDangerButton />
        </form>
      )}
    </AdminCard>
  );
}
