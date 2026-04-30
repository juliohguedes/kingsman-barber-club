import type { LucideIcon } from "lucide-react";

import type { Differential } from "@/types/home";

type DifferentialCardProps = {
  differential: Differential;
  icon: LucideIcon;
};

export function DifferentialCard({
  differential,
  icon: Icon,
}: DifferentialCardProps) {
  return (
    <article className="rounded-lg border border-border bg-black/24 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/45 hover:bg-primary/10">
      <span className="grid size-11 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="mt-5 font-heading text-2xl font-semibold leading-none text-foreground">
        {differential.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {differential.description}
      </p>
    </article>
  );
}
