import { AdminQuotationsClient } from "@/components/admin/AdminQuotationsClient";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export default async function AdminQuotationsPage() {
  const settings = await getWebsiteSettings();
  return (
    <AdminQuotationsClient
      whatsappInternational={settings.company.whatsappInternational}
    />
  );
}
