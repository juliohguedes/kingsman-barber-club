import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";

import type { BarberProfile } from "@/types/home";

type BarberCardProps = {
  barber: BarberProfile;
};

export function BarberCard({ barber }: BarberCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card/75 shadow-[0_30px_90px_rgba(0,0,0,0.28)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          alt={`${barber.name}, ${barber.role} da Kingsman Barber Club`}
          className="object-cover transition duration-700 group-hover:scale-105"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={barber.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {barber.role}
            </p>
            <h3 className="mt-2 font-heading text-3xl font-semibold leading-none text-foreground">
              {barber.name}
            </h3>
          </div>
          <span className="rounded-lg border border-primary/45 bg-black/45 px-3 py-2 text-xs font-bold text-primary backdrop-blur-md">
            {barber.experience}
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm leading-7 text-muted-foreground">
          {barber.signature}
        </p>
        <div className="mt-5 grid gap-2">
          {barber.specialties.map((specialty) => (
            <div
              className="flex items-center gap-2 text-sm text-foreground"
              key={specialty}
            >
              <BadgeCheck aria-hidden="true" className="size-4 text-primary" />
              {specialty}
            </div>
          ))}
        </div>
        <Link
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3 hover:text-copper-soft"
          href="#agendamento"
        >
          Escolher profissional
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
