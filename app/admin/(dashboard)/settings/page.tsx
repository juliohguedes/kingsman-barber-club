import {
  AdminCard,
  AdminInput,
  AdminPageHeader,
  AdminSubmit,
} from "@/components/admin/admin-page";
import { saveSettings } from "@/app/admin/actions";
import { fallbackSettings } from "@/lib/admin/fallback";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { SiteSettingsRow } from "@/types/admin";

export default async function AdminSettingsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", "singleton")
    .maybeSingle<SiteSettingsRow>();
  const settings = data ?? fallbackSettings;

  return (
    <>
      <AdminPageHeader
        description="Atualize contato, WhatsApp, endereço, mapa, redes sociais e SEO base sem editar código."
        eyebrow="Configurações gerais"
        title="Presença digital configurável."
      />

      <form action={saveSettings} className="grid gap-5 xl:grid-cols-2">
        <AdminCard className="grid gap-4">
          <h2 className="font-heading text-3xl font-semibold text-foreground">
            Dados comerciais
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminInput
              defaultValue={settings.phone}
              label="Telefone"
              name="phone"
              placeholder="(11) 99999-9999"
            />
            <AdminInput
              defaultValue={settings.whatsapp_number}
              label="WhatsApp"
              name="whatsapp_number"
              placeholder="5511999999999"
            />
          </div>
          <AdminInput
            defaultValue={settings.email}
            label="E-mail"
            name="email"
            type="email"
          />
          <AdminInput
            defaultValue={settings.address}
            label="Endereço"
            name="address"
          />
          <AdminInput
            defaultValue={settings.hours_label}
            label="Horário exibido no site"
            name="hours_label"
          />
          <AdminInput
            defaultValue={settings.maps_url}
            label="Link de rota"
            name="maps_url"
          />
          <AdminInput
            defaultValue={settings.maps_embed_url}
            label="Embed do Google Maps"
            name="maps_embed_url"
          />
        </AdminCard>

        <AdminCard className="grid gap-4">
          <h2 className="font-heading text-3xl font-semibold text-foreground">
            SEO e links
          </h2>
          <AdminInput
            defaultValue={settings.instagram_url}
            label="Instagram"
            name="instagram_url"
          />
          <AdminInput
            defaultValue={settings.facebook_url}
            label="Facebook"
            name="facebook_url"
          />
          <AdminInput
            defaultValue={settings.meta_title}
            label="Meta title"
            name="meta_title"
          />
          <AdminInput
            defaultValue={settings.meta_description}
            label="Meta description"
            name="meta_description"
            textarea
          />
          <AdminInput
            defaultValue={settings.meta_keywords}
            label="Palavras-chave"
            name="meta_keywords"
            placeholder="barbearia premium, corte masculino"
          />
          <AdminSubmit>Salvar configurações</AdminSubmit>
        </AdminCard>
      </form>
    </>
  );
}
