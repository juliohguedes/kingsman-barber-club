import Image from "next/image";

import type { GalleryItem } from "@/types/home";
import { cn } from "@/lib/utils";

type GalleryTileProps = {
  item: GalleryItem;
};

export function GalleryTile({ item }: GalleryTileProps) {
  return (
    <article
      className={cn(
        "group relative min-h-80 overflow-hidden rounded-lg border border-border bg-card shadow-[0_30px_90px_rgba(0,0,0,0.25)]",
        item.span === "wide" && "md:col-span-2",
        item.span === "tall" && "md:row-span-2 md:min-h-[42rem]"
      )}
    >
      <Image
        alt={`${item.title} - ${item.category}`}
        className="object-cover transition duration-700 group-hover:scale-105"
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        src={item.image}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {item.category}
        </p>
        <h3 className="mt-2 font-heading text-3xl font-semibold leading-none text-foreground">
          {item.title}
        </h3>
      </div>
    </article>
  );
}
