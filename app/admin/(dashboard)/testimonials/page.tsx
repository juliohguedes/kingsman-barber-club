import {
  AdminCard,
  AdminDangerButton,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import { deleteTestimonial, saveTestimonial } from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { TestimonialRow } from "@/types/admin";

export default async function AdminTestimonialsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true })
    .returns<TestimonialRow[]>();
  const testimonials = data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Publique avaliações que reforçam confiança, pontualidade, experiência e resultado."
        eyebrow="Gestão de depoimentos"
        title="Prova social editável."
      />

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1fr]">
        <TestimonialForm />

        <div className="grid gap-4">
          {testimonials.map((testimonial) => (
            <TestimonialForm
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function TestimonialForm({ testimonial }: { testimonial?: TestimonialRow }) {
  return (
    <AdminCard>
      <form action={saveTestimonial} className="grid gap-4">
        <input name="id" type="hidden" value={testimonial?.id ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminInput
            defaultValue={testimonial?.name}
            label="Nome"
            name="name"
            placeholder="Henrique A."
            required
          />
          <AdminInput
            defaultValue={testimonial?.role}
            label="Perfil"
            name="role"
            placeholder="Executivo comercial"
          />
          <AdminInput
            defaultValue={testimonial?.rating ?? "5.0"}
            label="Nota"
            name="rating"
            placeholder="5.0"
          />
          <AdminInput
            defaultValue={testimonial?.display_order ?? 0}
            label="Ordem"
            name="display_order"
            type="number"
          />
        </div>
        <AdminInput
          defaultValue={testimonial?.quote}
          label="Depoimento"
          name="quote"
          required
          textarea
        />
        <label className="flex items-center gap-2 text-sm font-bold text-foreground">
          <input
            className="size-4 accent-primary"
            defaultChecked={testimonial?.active ?? true}
            name="active"
            type="checkbox"
          />
          Depoimento ativo
        </label>
        <AdminSubmit>
          {testimonial ? "Salvar depoimento" : "Adicionar depoimento"}
        </AdminSubmit>
      </form>
      {testimonial && (
        <form action={deleteTestimonial} className="mt-3">
          <input name="id" type="hidden" value={testimonial.id} />
          <AdminDangerButton />
        </form>
      )}
    </AdminCard>
  );
}
