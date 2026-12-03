import { redirect } from "next/navigation";
import { AdminSettingsClient } from "@/components/admin/AdminSettingsClient";
import { verifyAdminRequest } from "@/lib/auth/verify-admin";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const ctx = await verifyAdminRequest();
  if (!ctx) redirect("/admin/login");
  return <AdminSettingsClient currentAdmin={ctx.admin} />;
}
