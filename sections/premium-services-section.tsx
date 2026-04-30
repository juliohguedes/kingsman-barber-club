import { BadgeCheck, Crown, Droplets, Scissors, Sparkles } from "lucide-react";

import { BookingAnchorCta } from "@/components/booking/booking-anchor-cta";
import { ServiceCard } from "@/components/home/service-card";
import { SectionHeading } from "@/components/section-heading";
import { premiumServices } from "@/constants/home";
import type { PremiumService } from "@/types/home";

const serviceIcons = [Scissors, Sparkles, Crown, BadgeCheck, Droplets];

type PremiumServicesSectionProps = {
  services?: PremiumService[];
};

export function PremiumServicesSection({
  services = premiumServices,
}: PremiumServicesSectionProps) {
  return (
    <section className="section-y bg-background" id="servicos">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_0.7fr] lg:items-end">
          <SectionHeading
            description="Serviços com tempo reservado, leitura de estilo e acabamento preciso para quem busca presença sem excesso."
            eyebrow="Serviços premium"
            title="Rituais masculinos para imagem, presença e confiança."
          />
          <div className="rounded-lg border border-border bg-card/55 p-5">
            <p className="text-sm leading-7 text-muted-foreground">
              Escolha o ritual ideal e envie sua preferência pelo agendamento
              inteligente. A equipe confirma disponibilidade com tudo já
              organizado.
            </p>
            <BookingAnchorCta className="mt-5 w-full sm:w-auto" />
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Scissors;

            return (
              <ServiceCard
                icon={Icon}
                index={index}
                key={service.title}
                service={service}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
