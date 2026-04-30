import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/admin/auth";

export default async function AdminLoginPage() {
  const admin = await getAdminSession();

  if (admin) {
    redirect("/admin");
  }

  return (
    <main className="grid min-h-svh place-items-center bg-[linear-gradient(135deg,#070706,#10110f_52%,#171816)] px-5 py-12">
      <LoginForm />
    </main>
  );
}
