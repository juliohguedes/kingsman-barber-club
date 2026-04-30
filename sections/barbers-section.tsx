import { Award, ShieldCheck, Sparkles } from "lucide-react";

import { BarberCard } from "@/components/home/barber-card";
import { SectionHeading } from "@/components/section-heading";
import { barbers } from "@/constants/home";
import type { BarberProfile } from "@/types/home";

type BarbersSectionProps = {
  barbers?: BarberProfile[];
};

export function BarbersSection({ barbers: items = barbers }: BarbersSectionProps) {
  return (
    <section
      className="section-y hairline-top bg-[linear-gradient(180deg,#0a0908,#11100e)]"
      id="barbeiros"
    >
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-end">
          <SectionHeading
            description="Especialistas com estilos complementares para corte, barba e finalização de alto padrão."
            eyebrow="Conheça nossos barbeiros"
            title="Profissionais que tratam estilo como assinatura."
          />

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Award, label: "Técnica validada" },
              { icon: ShieldCheck, label: "Atendimento reservado" },
              { icon: Sparkles, label: "Imagem sob medida" },
            ].map((item) => (
              <div
                className="rounded-lg border border-border bg-black/25 p-4"
                key={item.label}
              >
                <item.icon aria-hidden="true" className="size-5 text-primary" />
                <p className="mt-3 text-sm font-bold text-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((barber) => (
            <BarberCard barber={barber} key={barber.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
