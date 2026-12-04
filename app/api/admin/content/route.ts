import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  getWebsiteSettings,
  mergeWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { websiteSettingsSchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";
import type { WebsiteSettings } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const settings = await getWebsiteSettings();
  return NextResponse.json({ settings });
}

async function handleSaveSettings(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const raw = (await request.json()) as Partial<WebsiteSettings>;
    const current = await getWebsiteSettings();
    const merged = mergeWebsiteSettings(current, raw);
    const parsed = websiteSettingsSchema.safeParse(merged);

    if (!parsed.success) {
      const flat = parsed.error.flatten();
      const firstIssue = parsed.error.issues[0];
      const fieldLabel = firstIssue
        ? `${firstIssue.path.join(".")}: ${firstIssue.message}`
        : "Validation failed";

      return NextResponse.json(
        {
          error: fieldLabel,
          details: flat.fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated: WebsiteSettings = {
      ...parsed.data,
      company: {
        ...parsed.data.company,
        logoStoragePath: parsed.data.company.logoStoragePath || "",
      },
      updatedAt: new Date().toISOString(),
    };

    await db.collection("websiteSettings").doc("main").set(updated);
    revalidatePublicPages();

    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to save website settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  return handleSaveSettings(request);
}

export async function PATCH(request: Request) {
  return handleSaveSettings(request);
}
