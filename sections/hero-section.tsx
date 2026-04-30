import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Crown, ShieldCheck, Sparkles } from "lucide-react";

import { BookingAnchorCta } from "@/components/booking/booking-anchor-cta";
import { HeroMetricCard } from "@/components/hero/hero-metric-card";
import { HeroReservationPanel } from "@/components/hero/hero-reservation-panel";
import { heroStats, siteConfig } from "@/constants/site";
import type { SiteSettingsRow } from "@/types/admin";

type HeroSectionProps = {
  settings?: SiteSettingsRow;
};

export function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden border-b border-border bg-background"
      id="inicio"
    >
      <Image
        alt="Interior premium da Kingsman Barber Club em preto fosco e cobre"
        className="hero-kenburns object-cover object-[67%_center]"
        fill
        priority
        sizes="100vw"
        src="/assets/images/kingsman-hero.png"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070706_0%,rgba(7,7,6,0.96)_32%,rgba(7,7,6,0.70)_60%,rgba(7,7,6,0.30)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,6,0.72)_0%,rgba(7,7,6,0.08)_34%,rgba(7,7,6,0.82)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="hero-copper-scan absolute inset-y-0 left-[52%] hidden w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent opacity-70 lg:block" />
      <div className="pointer-events-none absolute inset-4 hidden border border-primary/18 lg:block" />

      <div className="container-shell relative z-10 grid min-h-[calc(100svh-5rem)] items-center gap-12 py-14 sm:py-18 lg:grid-cols-[minmax(0,0.98fr)_minmax(320px,0.52fr)] lg:py-20 xl:py-24">
        <div className="max-w-3xl">
          <div
            className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-primary/35 bg-black/35 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-primary backdrop-blur-md"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            {siteConfig.position}
          </div>

          <p
            className="hero-fade-up mt-7 flex items-center gap-3 font-heading text-2xl font-semibold text-primary sm:text-3xl"
            style={{ "--delay": "180ms" } as React.CSSProperties}
          >
            <Crown aria-hidden="true" className="size-5" />
            {siteConfig.name}
          </p>
          <h1
            className="hero-fade-up mt-4 max-w-3xl text-balance font-heading text-5xl font-semibold leading-[0.88] text-foreground sm:text-6xl lg:text-8xl"
            style={{ "--delay": "280ms" } as React.CSSProperties}
          >
            Estilo, precisão e{" "}
            <span className="text-primary drop-shadow-[0_0_24px_rgba(196,122,69,0.24)]">
              presença
            </span>{" "}
            em cada detalhe
          </h1>
          <p
            className="hero-fade-up mt-7 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg"
            style={{ "--delay": "390ms" } as React.CSSProperties}
          >
            {settings?.meta_description ?? siteConfig.displayDescription}
          </p>

          <div
            className="hero-fade-up mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ "--delay": "500ms" } as React.CSSProperties}
          >
            <BookingAnchorCta className="h-14 w-full px-6 text-[0.95rem] sm:w-auto" />
            <Link
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-primary/32 bg-black/32 px-6 text-[0.95rem] font-bold text-foreground backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-primary/70 hover:bg-primary/10 sm:w-auto"
              href="#servicos"
            >
              Conhecer serviços
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div
            className="hero-fade-up mt-6 flex max-w-2xl items-start gap-3 border-l border-primary/45 pl-4 text-sm leading-7 text-muted-foreground"
            style={{ "--delay": "610ms" } as React.CSSProperties}
          >
            <Sparkles
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-primary"
            />
            <p>
              Um atendimento reservado, preciso e pensado para homens que
              tratam imagem como parte da própria assinatura.
            </p>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <HeroMetricCard
                index={index}
                key={stat.label}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </dl>
        </div>

        <div className="hero-fade-up hidden justify-self-end lg:block lg:w-full lg:max-w-sm" style={{ "--delay": "620ms" } as React.CSSProperties}>
          <HeroReservationPanel hoursLabel={settings?.hours_label} />
        </div>
      </div>
    </section>
  );
}
