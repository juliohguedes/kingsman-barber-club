import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type HeroMetricCardProps = {
  value: string;
  label: string;
  index: number;
};

export function HeroMetricCard({ value, label, index }: HeroMetricCardProps) {
  return (
    <div
      className={cn(
        "hero-fade-up group relative overflow-hidden rounded-lg border border-primary/24",
        "bg-black/28 px-4 py-4 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-md",
        "transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10"
      )}
      style={{ "--delay": `${720 + index * 110}ms` } as CSSProperties}
    >
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <dt className="font-heading text-3xl font-semibold leading-none text-foreground">
        {value}
      </dt>
      <dd className="mt-2 text-[0.68rem] font-bold uppercase leading-5 tracking-[0.18em] text-muted-foreground">
        {label}
      </dd>
    </div>
  );
}
