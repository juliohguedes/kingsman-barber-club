import Link from "next/link";
import {
  CalendarClock,
  GalleryHorizontalEnd,
  Home,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Scissors,
  Search,
  Settings,
  UsersRound,
} from "lucide-react";

import { logoutAdminAction } from "@/app/admin/actions";
import { BrandMark } from "@/components/brand/brand-mark";
import type { AdminSession } from "@/lib/admin/auth";

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/gallery", label: "Galeria", icon: GalleryHorizontalEnd },
  { href: "/admin/services", label: "Serviços", icon: Scissors },
  { href: "/admin/team", label: "Equipe", icon: UsersRound },
  { href: "/admin/hours", label: "Horários", icon: CalendarClock },
  { href: "/admin/appointments", label: "Agendamentos", icon: Home },
  { href: "/admin/testimonials", label: "Depoimentos", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Configurações + SEO", icon: Settings },
];

type AdminLayoutShellProps = {
  admin: AdminSession;
  children: React.ReactNode;
};

export function AdminLayoutShell({ admin, children }: AdminLayoutShellProps) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-border bg-[#080807]/95 p-5 backdrop-blur-xl lg:block">
        <BrandMark />

        <nav className="mt-8 grid gap-2" aria-label="Navegação administrativa">
          {adminNavItems.map((item) => (
            <Link
              className="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 text-sm font-bold text-muted-foreground transition hover:border-primary/30 hover:bg-primary/10 hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              <item.icon
                aria-hidden="true"
                className="size-4 text-primary transition group-hover:scale-110"
              />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute inset-x-5 bottom-5 rounded-lg border border-border bg-card/72 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Admin
          </p>
          <p className="mt-2 truncate text-sm font-bold text-foreground">
            {admin.email}
          </p>
          <form action={logoutAdminAction} className="mt-4">
            <button className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-black/24 text-sm font-bold text-muted-foreground transition hover:border-primary/50 hover:text-foreground">
              <LogOut aria-hidden="true" className="size-4" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
          <div className="flex min-h-16 flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Kingsman Admin
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Conteúdo, agenda e SEO em um painel comercial.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card/70 px-4 text-sm font-bold text-foreground transition hover:border-primary/50 hover:bg-primary/10"
                href="/"
                target="_blank"
              >
                <Search aria-hidden="true" className="size-4 text-primary" />
                Ver site
              </Link>
              <form action={logoutAdminAction} className="lg:hidden">
                <button
                  aria-label="Sair"
                  className="grid size-10 place-items-center rounded-lg border border-border bg-card/70 text-muted-foreground"
                >
                  <LogOut aria-hidden="true" className="size-4" />
                </button>
              </form>
            </div>
          </div>
          <nav
            aria-label="Navegação administrativa mobile"
            className="flex gap-2 overflow-x-auto border-t border-border px-5 py-3 lg:hidden"
          >
            {adminNavItems.map((item) => (
              <Link
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border bg-card/60 px-3 text-sm font-bold text-muted-foreground"
                href={item.href}
                key={item.href}
              >
                <item.icon aria-hidden="true" className="size-4 text-primary" />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="px-5 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
