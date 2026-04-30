import type { BookingFlowStep } from "@/types/home";

type ProcessStepCardProps = {
  step: BookingFlowStep;
  index: number;
};

export function ProcessStepCard({ step, index }: ProcessStepCardProps) {
  return (
    <article className="relative rounded-lg border border-border bg-card/72 p-5">
      <span className="grid size-12 place-items-center rounded-lg border border-primary/45 bg-primary/10 font-heading text-2xl font-semibold text-primary">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-6 font-heading text-3xl font-semibold leading-none text-foreground">
        {step.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">
        {step.description}
      </p>
    </article>
  );
}
