import { redirect } from "next/navigation";
import { verifyAdminRequest } from "@/lib/auth/verify-admin";

export const dynamic = "force-dynamic";

export default async function AdminRootPage() {
  const ctx = await verifyAdminRequest();
  if (ctx) {
    redirect("/admin/dashboard");
  }
  redirect("/admin/login");
}
