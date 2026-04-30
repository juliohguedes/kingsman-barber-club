import { Quote, Star } from "lucide-react";

import type { Testimonial } from "@/types/home";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="rounded-lg border border-border bg-card/72 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between gap-4">
        <Quote aria-hidden="true" className="size-7 text-primary" />
        <div className="flex items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
          <Star aria-hidden="true" className="size-3.5 fill-current" />
          {testimonial.rating}
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 text-foreground">
        “{testimonial.quote}”
      </p>
      <div className="mt-8 border-t border-border pt-5">
        <p className="font-heading text-2xl font-semibold text-foreground">
          {testimonial.name}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {testimonial.role}
        </p>
      </div>
    </article>
  );
}
