import Image from "next/image";

import {
  AdminCard,
  AdminDangerButton,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import { deleteGalleryItem, saveGalleryItem } from "@/app/admin/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GalleryRow } from "@/types/admin";

export default async function AdminGalleryPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("gallery_items")
    .select("*")
    .order("display_order", { ascending: true })
    .returns<GalleryRow[]>();
  const gallery = data ?? [];

  return (
    <>
      <AdminPageHeader
        description="Atualize o portfólio visual da barbearia com fotos, categorias, títulos e ordem de exibição."
        eyebrow="Galeria / Portfólio"
        title="Fotos que vendem o acabamento."
      />

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1fr]">
        <GalleryForm />

        <div className="grid gap-4">
          {gallery.map((item) => (
            <GalleryForm item={item} key={item.id} />
          ))}
        </div>
      </div>
    </>
  );
}

function GalleryForm({ item }: { item?: GalleryRow }) {
  return (
    <AdminCard>
      {item?.image_url && (
        <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-black/30">
          <Image
            alt={item.title}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 40vw, 100vw"
            src={item.image_url}
          />
        </div>
      )}
      <form
        action={saveGalleryItem}
        className="grid gap-4"
        encType="multipart/form-data"
      >
        <input name="id" type="hidden" value={item?.id ?? ""} />
        <input name="image_current" type="hidden" value={item?.image_url ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminInput
            defaultValue={item?.title}
            label="Título"
            name="title"
            placeholder="Low fade texturizado"
            required
          />
          <AdminInput
            defaultValue={item?.category}
            label="Categoria"
            name="category"
            placeholder="Corte premium"
          />
          <AdminInput
            defaultValue={item?.display_order ?? 0}
            label="Ordem"
            name="display_order"
            type="number"
          />
          <label className="grid gap-2 text-sm font-bold text-foreground">
            Formato
            <select
              className="h-11 rounded-lg border border-border bg-black/24 px-3 text-sm font-medium text-foreground outline-none"
              defaultValue={item?.span ?? "default"}
              name="span"
            >
              <option value="default">Padrão</option>
              <option value="wide">Largo</option>
              <option value="tall">Alto</option>
            </select>
          </label>
        </div>
        <AdminInput
          accept="image/*"
          label="Foto"
          name="image"
          required={!item}
          type="file"
        />
        <label className="flex items-center gap-2 text-sm font-bold text-foreground">
          <input
            className="size-4 accent-primary"
            defaultChecked={item?.active ?? true}
            name="active"
            type="checkbox"
          />
          Exibir no site
        </label>
        <AdminSubmit>{item ? "Salvar foto" : "Adicionar foto"}</AdminSubmit>
      </form>
      {item && (
        <form action={deleteGalleryItem} className="mt-3">
          <input name="id" type="hidden" value={item.id} />
          <AdminDangerButton />
        </form>
      )}
    </AdminCard>
  );
}
