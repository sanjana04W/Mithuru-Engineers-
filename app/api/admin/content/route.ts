import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";
import { websiteSettingsSchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const settings = await getWebsiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const raw = await request.json();
    const parsed = websiteSettingsSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };

    await db.collection("websiteSettings").doc("main").set(updated, { merge: true });
    revalidatePublicPages();

    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to save website settings." },
      { status: 500 }
    );
  }
}
