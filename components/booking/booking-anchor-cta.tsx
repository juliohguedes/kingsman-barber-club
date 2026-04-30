import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { CalendarCheck, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

type BookingAnchorCtaProps = Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href"
> & {
  href?: ComponentPropsWithoutRef<typeof Link>["href"];
  label?: string;
  tone?: "solid" | "outline";
};

const toneClasses = {
  solid:
    "border-primary bg-primary text-primary-foreground shadow-[0_18px_54px_rgba(196,122,69,0.26)] hover:bg-copper-soft",
  outline:
    "border-primary/42 bg-black/28 text-foreground backdrop-blur-md hover:border-primary/75 hover:bg-primary/10",
};

export function BookingAnchorCta({
  className,
  href = "#agendamento",
  label = "Agendar horário",
  tone = "solid",
  ...props
}: BookingAnchorCtaProps) {
  return (
    <Link
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        toneClasses[tone],
        className
      )}
      href={href}
      {...props}
    >
      <CalendarCheck aria-hidden="true" className="size-4" />
      {label}
      <ChevronRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
