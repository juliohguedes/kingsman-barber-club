import Link from "next/link";

import { WhatsAppCta } from "@/components/whatsapp-cta";

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-shell max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
          404
        </p>
        <h1 className="mt-4 font-heading text-5xl font-semibold text-foreground">
          Página não encontrada
        </h1>
        <p className="mt-4 text-muted-foreground">
          O endereço pode ter mudado, mas o agendamento continua a um clique.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-5 text-sm font-bold transition hover:border-primary/60 hover:bg-primary/10"
            href="/"
          >
            Voltar ao início
          </Link>
          <WhatsAppCta />
        </div>
      </div>
    </section>
  );
}
