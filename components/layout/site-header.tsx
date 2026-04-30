"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { BookingAnchorCta } from "@/components/booking/booking-anchor-cta";
import { BrandMark } from "@/components/brand/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";
import type { SiteSettingsRow } from "@/types/admin";

type SiteHeaderProps = {
  settings?: SiteSettingsRow;
};

export function SiteHeader({ settings }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <Link aria-label={siteConfig.name} href="#inicio">
          <BrandMark />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <Link
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <BookingAnchorCta className="h-11" label="Agendar agora" />
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                aria-label="Abrir menu"
                className="border-border bg-card/80 text-foreground hover:bg-secondary md:hidden"
                size="icon-lg"
                variant="outline"
              />
            }
          >
            <MenuIcon aria-hidden="true" className="size-5" />
          </SheetTrigger>
          <SheetContent
            className="border-border bg-card p-0 text-foreground"
            side="right"
          >
            <SheetHeader className="border-b border-border p-5">
              <BrandMark />
              <SheetTitle className="sr-only">{siteConfig.name}</SheetTitle>
              <SheetDescription className="pt-3 text-left leading-6">
                {settings?.hours_label ??
                  "Atendimento premium com agendamento rápido via WhatsApp."}
              </SheetDescription>
            </SheetHeader>

            <nav className="grid gap-2 p-5" aria-label="Menu mobile">
              {navItems.map((item) => (
                <Link
                  className={cn(
                    "rounded-lg border border-transparent px-3 py-3 text-base font-medium text-foreground transition",
                    "hover:border-primary/30 hover:bg-primary/10"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto border-t border-border p-5">
              <BookingAnchorCta className="w-full" label="Agendar agora" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
