import { cn } from "@/lib/utils";

type AdminPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function AdminPageHeader({
  description,
  eyebrow,
  title,
}: AdminPageHeaderProps) {
  return (
    <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold leading-none text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}

export function AdminCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-lg border border-border bg-card/72 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22)]",
        className
      )}
    >
      {children}
    </section>
  );
}

export function AdminInput({
  label,
  textarea,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label: string;
    textarea?: boolean;
  }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-foreground">
      {label}
      {textarea ? (
        <textarea
          className="min-h-28 rounded-lg border border-border bg-black/24 px-3 py-3 text-sm font-medium leading-6 text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary/70 focus:ring-3 focus:ring-ring/40"
          {...props}
        />
      ) : (
        <input
          className="h-11 rounded-lg border border-border bg-black/24 px-3 text-sm font-medium text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary/70 focus:ring-3 focus:ring-ring/40"
          {...props}
        />
      )}
    </label>
  );
}

export function AdminSubmit({ children = "Salvar" }: { children?: string }) {
  return (
    <button
      className="inline-flex h-11 items-center justify-center rounded-lg border border-primary bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-copper-soft"
      type="submit"
    >
      {children}
    </button>
  );
}

export function AdminDangerButton({
  children = "Remover",
}: {
  children?: string;
}) {
  return (
    <button
      className="inline-flex h-10 items-center justify-center rounded-lg border border-destructive/45 bg-destructive/10 px-4 text-sm font-bold text-destructive transition hover:bg-destructive/20"
      type="submit"
    >
      {children}
    </button>
  );
}
