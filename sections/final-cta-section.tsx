import Image from "next/image";
import { ArrowRight, Crown } from "lucide-react";

import { BookingAnchorCta } from "@/components/booking/booking-anchor-cta";

export function FinalCtaSection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border">
      <Image
        alt="Ambiente premium da Kingsman Barber Club"
        className="object-cover object-center"
        fill
        sizes="100vw"
        src="/assets/images/kingsman-hero.png"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070706_0%,rgba(7,7,6,0.90)_50%,rgba(7,7,6,0.54)_100%)]" />

      <div className="container-shell relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-black/35 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary backdrop-blur-md">
            <Crown aria-hidden="true" className="size-4" />
            Sua próxima presença começa aqui
          </div>
          <h2 className="mt-7 text-balance font-heading text-5xl font-semibold leading-[0.9] text-foreground sm:text-6xl">
            Reserve uma experiência que comunica antes de você falar.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Corte, barba e acabamento em um ambiente desenhado para homens que
            valorizam tempo, imagem e consistência.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookingAnchorCta className="h-14 px-6 text-[0.95rem]" />
            <a
              className="inline-flex h-14 items-center justify-center gap-2 rounded-lg border border-primary/35 bg-black/35 px-6 text-[0.95rem] font-bold text-foreground backdrop-blur-md transition hover:border-primary/70 hover:bg-primary/10"
              href="#localizacao"
            >
              Ver localização
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
