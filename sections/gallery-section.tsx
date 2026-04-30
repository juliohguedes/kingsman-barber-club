import { GalleryTile } from "@/components/home/gallery-tile";
import { SectionHeading } from "@/components/section-heading";
import { galleryItems } from "@/constants/home";
import type { GalleryItem } from "@/types/home";

type GallerySectionProps = {
  galleryItems?: GalleryItem[];
};

export function GallerySection({
  galleryItems: items = galleryItems,
}: GallerySectionProps) {
  return (
    <section className="section-y bg-background" id="galeria">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="Cortes limpos, barba alinhada, textura premium e detalhes que mostram o acabamento antes da conversa."
          eyebrow="Galeria de cortes"
          title="Resultado visual com presença, técnica e acabamento."
        />

        <div className="mt-10 grid auto-rows-[minmax(20rem,auto)] gap-5 md:grid-cols-3">
          {items.map((item) => (
            <GalleryTile item={item} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
