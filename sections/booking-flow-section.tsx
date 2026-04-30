import { MessageCircleMore } from "lucide-react";

import { BookingForm } from "@/components/booking/booking-form";
import { ProcessStepCard } from "@/components/home/process-step-card";
import { SectionHeading } from "@/components/section-heading";
import { bookingFlow } from "@/constants/home";
import type { SiteSettingsRow } from "@/types/admin";
import type { BarberProfile, PremiumService } from "@/types/home";

type BookingFlowSectionProps = {
  barbers?: BarberProfile[];
  services?: PremiumService[];
  settings?: SiteSettingsRow;
};

export function BookingFlowSection({
  barbers,
  services,
  settings,
}: BookingFlowSectionProps) {
  const bookingServices = services?.map((service) => ({
    value: service.title,
    label: service.title,
    duration: service.duration,
    detail: service.detail,
  }));
  const bookingBarbers = barbers?.map((barber) => ({
    value: barber.name,
    label: barber.name,
    role: barber.role,
    specialty: barber.specialties.join(", "),
  }));

  return (
    <section className="section-y bg-background" id="agendamento">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_0.58fr] lg:items-end">
          <SectionHeading
            description="Escolha serviço, profissional, data e período em poucos passos. A mensagem chega pronta para a equipe confirmar disponibilidade."
            eyebrow="Agendamento inteligente"
            title="Seu pedido chega no WhatsApp com tudo organizado."
          />
          <div className="rounded-lg border border-border bg-card/55 p-5">
            <MessageCircleMore
              aria-hidden="true"
              className="size-6 text-primary"
            />
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Menos troca de mensagens, mais clareza para reservar o horário
              ideal com o barbeiro certo.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <BookingForm
            barbers={bookingBarbers}
            services={bookingServices}
            whatsappNumber={settings?.whatsapp_number}
          />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {bookingFlow.map((step, index) => (
            <ProcessStepCard index={index} key={step.title} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
