"use client";

import { useActionState } from "react";
import { LockKeyhole, Mail } from "lucide-react";

import { loginAdminAction, type AdminActionState } from "@/app/admin/actions";

const initialState: AdminActionState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(
    loginAdminAction,
    initialState
  );

  return (
    <form
      action={action}
      className="w-full max-w-md rounded-lg border border-primary/35 bg-card/88 p-6 shadow-[0_32px_110px_rgba(0,0,0,0.38)]"
    >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Acesso administrativo
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold leading-none text-foreground">
          Painel Kingsman
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Entre para gerenciar serviços, galeria, equipe, agenda e SEO do site.
        </p>
      </div>

      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-foreground">
          E-mail
          <span className="relative">
            <Mail
              aria-hidden="true"
              className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-primary"
            />
            <input
              autoComplete="email"
              className="h-12 w-full rounded-lg border border-border bg-black/28 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-primary/70 focus:ring-3 focus:ring-ring/40"
              name="email"
              placeholder="admin@kingsman.com"
              type="email"
            />
          </span>
        </label>

        <label className="grid gap-2 text-sm font-bold text-foreground">
          Senha
          <span className="relative">
            <LockKeyhole
              aria-hidden="true"
              className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-primary"
            />
            <input
              autoComplete="current-password"
              className="h-12 w-full rounded-lg border border-border bg-black/28 pl-11 pr-4 text-sm text-foreground outline-none transition focus:border-primary/70 focus:ring-3 focus:ring-ring/40"
              name="password"
              placeholder="Sua senha"
              type="password"
            />
          </span>
        </label>
      </div>

      {state.error && (
        <p className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm leading-6 text-destructive">
          {state.error}
        </p>
      )}

      <button
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-lg border border-primary bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-copper-soft disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Entrando..." : "Entrar no painel"}
      </button>
    </form>
  );
}
