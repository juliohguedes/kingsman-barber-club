import type { ComponentPropsWithoutRef } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";

import { siteConfig } from "@/constants/site";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppCtaProps = ComponentPropsWithoutRef<"a"> & {
  label?: string;
  message?: string;
  phone?: string;
  tone?: "solid" | "outline" | "ghost";
  icon?: "calendar" | "message";
};

const toneClasses = {
  solid:
    "border-primary bg-primary text-primary-foreground shadow-[0_16px_40px_rgba(196,122,69,0.22)] hover:bg-copper-soft",
  outline:
    "border-primary/50 bg-background/40 text-foreground hover:border-primary hover:bg-primary/10",
  ghost: "border-transparent bg-transparent text-primary hover:bg-primary/10",
};

export function WhatsAppCta({
  className,
  label = siteConfig.displayCtaLabel,
  message,
  phone,
  tone = "solid",
  icon = "calendar",
  ...props
}: WhatsAppCtaProps) {
  const Icon = icon === "calendar" ? CalendarCheck : MessageCircle;

  return (
    <a
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg border px-5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        toneClasses[tone],
        className
      )}
      href={createWhatsAppLink({ message, phone })}
      rel="noreferrer"
      target="_blank"
      {...props}
    >
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </a>
  );
}
