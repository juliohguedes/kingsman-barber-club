import { cn } from "@/lib/utils";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
};

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/45 bg-primary/10 font-heading text-2xl font-bold leading-none text-primary shadow-[0_0_32px_rgba(196,122,69,0.18)]">
        K
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-xl font-semibold tracking-normal text-foreground">
            Kingsman
          </span>
          <span className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Barber Club
          </span>
        </span>
      )}
    </div>
  );
}
