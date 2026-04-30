import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type BookingChoiceButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children"
> & {
  selected: boolean;
  title: string;
  description?: string;
  eyebrow?: string;
  meta?: string;
  icon?: ReactNode;
};

export function BookingChoiceButton({
  className,
  description,
  eyebrow,
  icon,
  meta,
  selected,
  title,
  type = "button",
  ...props
}: BookingChoiceButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={cn(
        "group relative flex h-full min-h-28 w-full items-start gap-3 rounded-lg border p-4 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        selected
          ? "border-primary/80 bg-primary/14 shadow-[0_18px_54px_rgba(196,122,69,0.18)]"
          : "border-border bg-black/24 hover:border-primary/55 hover:bg-primary/10",
        className
      )}
      type={type}
      {...props}
    >
      {icon && (
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-lg border transition",
            selected
              ? "border-primary/60 bg-primary text-primary-foreground"
              : "border-primary/35 bg-primary/10 text-primary"
          )}
        >
          {icon}
        </span>
      )}

      <span className="min-w-0 flex-1">
        {eyebrow && (
          <span className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </span>
        )}
        <span className="mt-1 block break-words font-heading text-2xl font-semibold leading-none text-foreground">
          {title}
        </span>
        {description && (
          <span className="mt-3 block break-words text-sm leading-6 text-muted-foreground">
            {description}
          </span>
        )}
        {meta && (
          <span className="mt-4 inline-flex rounded-lg border border-border bg-background/50 px-2.5 py-1 text-xs font-bold text-muted-foreground">
            {meta}
          </span>
        )}
      </span>

      <span
        className={cn(
          "absolute right-3 top-3 grid size-6 place-items-center rounded-full border transition",
          selected
            ? "scale-100 border-primary bg-primary text-primary-foreground opacity-100"
            : "scale-90 border-border bg-background/70 text-transparent opacity-50"
        )}
      >
        <Check aria-hidden="true" className="size-3.5" />
      </span>
    </button>
  );
}
