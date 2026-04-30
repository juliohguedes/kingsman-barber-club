import { CalendarClock, Crown, MessageCircle, ShieldCheck } from "lucide-react";

import { siteConfig } from "@/constants/site";

type HeroReservationPanelProps = {
  hoursLabel?: string;
};

export function HeroReservationPanel({ hoursLabel }: HeroReservationPanelProps) {
  const panelItems = [
    {
      icon: CalendarClock,
      label: "Horários selecionados",
      value: hoursLabel ?? siteConfig.hours,
    },
    {
      icon: ShieldCheck,
      label: "Experiência reservada",
      value: "Atendimento com hora marcada",
    },
    {
      icon: MessageCircle,
      label: "Canal direto",
      value: "Confirmação rápida via WhatsApp",
    },
  ];

  return (
    <aside className="hero-float relative rounded-lg border border-primary/35 bg-[#090807]/72 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl">
      <span className="absolute -inset-px -z-10 rounded-lg bg-gradient-to-br from-primary/35 via-transparent to-primary/10 opacity-70" />

      <div className="flex items-start justify-between gap-5 border-b border-border pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
            Concierge Kingsman
          </p>
          <p className="mt-3 font-heading text-3xl font-semibold leading-none text-foreground">
            Agenda premium
          </p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-primary/45 bg-primary/12 text-primary">
          <Crown aria-hidden="true" className="size-5" />
        </span>
      </div>

      <div className="grid gap-4 py-5">
        {panelItems.map((item) => (
          <div className="grid grid-cols-[2.25rem_1fr] gap-3" key={item.label}>
            <span className="grid size-9 place-items-center rounded-md bg-primary/10 text-primary">
              <item.icon aria-hidden="true" className="size-4" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {item.label}
              </span>
              <span className="mt-1 block text-sm font-semibold leading-6 text-foreground">
                {item.value}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-5">
        <p className="text-sm leading-7 text-muted-foreground">
          Preferência de dia, período e profissional reunidos antes da
          confirmação final.
        </p>
      </div>
    </aside>
  );
}
