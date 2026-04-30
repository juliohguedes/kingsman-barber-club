import Link from "next/link";
import { ArrowRight, Clock3, Mail, MapPin } from "lucide-react";

import { BookingAnchorCta } from "@/components/booking/booking-anchor-cta";
import { BrandMark } from "@/components/brand/brand-mark";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { navItems, siteConfig } from "@/constants/site";
import type { SiteSettingsRow } from "@/types/admin";

type SiteFooterProps = {
  settings?: SiteSettingsRow;
};

export function SiteFooter({ settings }: SiteFooterProps) {
  const contact = settings ?? {
    address: siteConfig.address,
    email: siteConfig.email,
    hours_label: siteConfig.hours,
    whatsapp_number: siteConfig.whatsappNumber,
  };

  return (
    <footer className="border-t border-border bg-[#050504]">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.1fr_0.65fr_0.8fr_0.85fr]">
        <div>
          <BrandMark />
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            {siteConfig.displayDescription}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <BookingAnchorCta label="Agendar agora" />
            <WhatsAppCta
              icon="message"
              label="WhatsApp direto"
              phone={contact.whatsapp_number}
              tone="outline"
            />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Navegação
          </h3>
          <nav className="mt-5 grid gap-3" aria-label="Navegação do rodapé">
            {navItems.map((item) => (
              <Link
                className="text-sm text-muted-foreground transition hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Experiência
          </h3>
          <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
            <p>Atendimento com hora marcada</p>
            <p>Profissionais especializados</p>
            <p>Ambiente reservado e alto padrão</p>
            <Link
              className="inline-flex items-center gap-2 font-bold text-primary transition hover:gap-3 hover:text-copper-soft"
              href="#agendamento"
            >
              Fazer pré-reserva
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Contato
          </h3>
          <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
            <p className="flex gap-2">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 text-primary" />
              <span>{contact.address}</span>
            </p>
            <p className="flex gap-2">
              <Clock3 aria-hidden="true" className="mt-0.5 size-4 text-primary" />
              <span>{contact.hours_label}</span>
            </p>
            <a
              className="flex gap-2 transition hover:text-foreground"
              href={`mailto:${contact.email}`}
            >
              <Mail aria-hidden="true" className="mt-0.5 size-4 text-primary" />
              <span>{contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70 py-5">
        <div className="container-shell flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos
            reservados.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <p>Corte, barba e presença com hora marcada.</p>
            <Link
              className="text-muted-foreground/70 transition hover:text-primary"
              href="/admin/login"
            >
              Acesso administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
