import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";
import { resolveCompanyLogoUrl } from "@/lib/utils/logo";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const settings = await getWebsiteSettings();
  const logoUrl = resolveCompanyLogoUrl(settings.company.logoUrl);

  return (
    <AdminLoginClient
      companyName={settings.company.name}
      logoUrl={logoUrl}
      adminSdkConfigured={isFirebaseAdminConfigured()}
    />
  );
}
