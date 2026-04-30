import { BadgeCheck, Clock3, Gem, Trophy, UserRoundCheck } from "lucide-react";

import { DifferentialCard } from "@/components/home/differential-card";
import { SectionHeading } from "@/components/section-heading";
import { differentials } from "@/constants/home";

const differentialIcons = [UserRoundCheck, Gem, BadgeCheck, Clock3, Trophy];

export function DifferentialsSection() {
  return (
    <section
      className="section-y hairline-top bg-[linear-gradient(180deg,#11100e,#070706)]"
      id="diferenciais"
    >
      <div className="container-shell">
        <SectionHeading
          description="Do primeiro contato ao acabamento final, cada etapa foi desenhada para entregar previsibilidade, conforto e alto padrão."
          eyebrow="Diferenciais da barbearia"
          title="Alto padrão percebido em cada ponto da experiência."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {differentials.map((differential, index) => {
            const Icon = differentialIcons[index] ?? BadgeCheck;

            return (
              <DifferentialCard
                differential={differential}
                icon={Icon}
                key={differential.title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
