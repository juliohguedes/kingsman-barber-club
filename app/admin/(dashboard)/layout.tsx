import { Providers } from "@/app/providers";
import { AdminLayoutShell } from "@/components/admin/admin-layout-shell";
import { requireAdmin } from "@/lib/admin/auth";

export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const admin = await requireAdmin();

  return (
    <Providers>
      <AdminLayoutShell admin={admin}>{children}</AdminLayoutShell>
    </Providers>
  );
}
