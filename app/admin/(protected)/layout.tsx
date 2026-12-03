import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { verifyAdminRequest } from "@/lib/auth/verify-admin";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";
import { resolveCompanyLogoUrl } from "@/lib/utils/logo";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    redirect("/admin/login");
  }

  const settings = await getWebsiteSettings();
  const logoUrl = resolveCompanyLogoUrl(settings.company.logoUrl);

  return (
    <AdminShell
      admin={ctx.admin}
      companyName={settings.company.name}
      logoUrl={logoUrl}
    >
      {children}
    </AdminShell>
  );
}
