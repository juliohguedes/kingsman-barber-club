import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

import type { PremiumService } from "@/types/home";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: PremiumService;
  icon: LucideIcon;
  index: number;
};

export function ServiceCard({ service, icon: Icon, index }: ServiceCardProps) {
  const featured = index === 2;

  return (
    <article
      className={cn(
        "group relative flex min-h-[24rem] flex-col overflow-hidden rounded-lg border bg-card/72 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.24)] transition duration-300 hover:-translate-y-1",
        featured
          ? "border-primary/60 bg-[linear-gradient(160deg,rgba(196,122,69,0.18),rgba(17,16,14,0.94)_48%,rgba(7,7,6,0.98))]"
          : "border-border hover:border-primary/45"
      )}
    >
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent opacity-70" />
      <div className="flex items-start justify-between gap-5">
        <span className="grid size-12 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="text-right text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
          {service.duration}
        </span>
      </div>

      <div className="mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          {service.detail}
        </p>
        <h3 className="mt-3 font-heading text-3xl font-semibold leading-none text-foreground">
          {service.title}
        </h3>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">
          {service.description}
        </p>
      </div>

      <div className="mt-auto border-t border-border pt-5">
        <p className="font-heading text-2xl font-semibold text-foreground">
          {service.price}
        </p>
        <Link
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3 hover:text-copper-soft"
          href="#agendamento"
        >
          Agendar serviço
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
