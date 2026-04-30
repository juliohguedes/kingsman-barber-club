import { TestimonialCard } from "@/components/home/testimonial-card";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/constants/home";
import type { Testimonial } from "@/types/home";

type TestimonialsSectionProps = {
  testimonials?: Testimonial[];
};

export function TestimonialsSection({
  testimonials: items = testimonials,
}: TestimonialsSectionProps) {
  return (
    <section className="section-y bg-[#0b0a09]" id="depoimentos">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_0.68fr] lg:items-end">
          <SectionHeading
            description="Confiança, pontualidade e acabamento consistente para quem escolhe a Kingsman como compromisso fixo de cuidado."
            eyebrow="Prova social"
            title="Clientes que voltam pelo padrão, não pela conveniência."
          />
          <div className="rounded-lg border border-primary/35 bg-primary/10 p-5">
            <p className="font-heading text-5xl font-semibold text-primary">
              4.9/5
            </p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Avaliação média baseada em atendimento, acabamento, ambiente e
              experiência de agendamento.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
