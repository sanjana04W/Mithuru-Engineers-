import { AdminInquiriesClient } from "@/components/admin/AdminInquiriesClient";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const settings = await getWebsiteSettings();
  return (
    <AdminInquiriesClient
      whatsappInternational={settings.company.whatsappInternational}
    />
  );
}
