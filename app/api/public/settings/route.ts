import { NextResponse } from "next/server";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getWebsiteSettings();
  return NextResponse.json({ settings });
}
