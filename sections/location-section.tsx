import { ArrowRight, Clock3, Mail, MapPin } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { siteConfig } from "@/constants/site";
import type { SiteSettingsRow } from "@/types/admin";

type LocationSectionProps = {
  settings?: SiteSettingsRow;
};

export function LocationSection({ settings }: LocationSectionProps) {
  const contact = settings ?? {
    address: siteConfig.address,
    email: siteConfig.email,
    hours_label: siteConfig.hours,
    maps_embed_url: siteConfig.mapsEmbedUrl,
    maps_url: siteConfig.mapsUrl,
    whatsapp_number: siteConfig.whatsappNumber,
  };

  return (
    <section className="section-y bg-background" id="localizacao">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <div className="flex flex-col justify-between">
            <SectionHeading
              description="Estamos em uma região central, com atendimento por horário marcado e confirmação rápida pelo WhatsApp."
              eyebrow="Localização + horário"
              title="Fácil de chegar. Melhor ainda de reservar."
            />

            <div className="mt-8 grid gap-4">
              <div className="rounded-lg border border-border bg-card/72 p-5">
                  <MapPin aria-hidden="true" className="size-5 text-primary" />
                <p className="mt-3 font-heading text-2xl font-semibold text-foreground">
                  {contact.address}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card/72 p-5">
                <Clock3 aria-hidden="true" className="size-5 text-primary" />
                <p className="mt-3 font-heading text-2xl font-semibold text-foreground">
                  {contact.hours_label}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card/72 p-5">
                <Mail aria-hidden="true" className="size-5 text-primary" />
                <a
                  className="mt-3 block font-heading text-2xl font-semibold text-foreground transition hover:text-primary"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCta
                className="w-full sm:w-auto"
                phone={contact.whatsapp_number}
              />
              <a
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-primary/42 bg-black/28 px-5 text-sm font-bold text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-primary/75 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"
                href={contact.maps_url}
                rel="noreferrer"
                target="_blank"
              >
                Traçar rota
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <div className="min-h-[32rem] overflow-hidden rounded-lg border border-primary/35 bg-card shadow-[0_30px_100px_rgba(0,0,0,0.28)]">
            <iframe
              className="h-full min-h-[32rem] w-full grayscale invert"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={contact.maps_embed_url}
              title="Mapa da Kingsman Barber Club"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
