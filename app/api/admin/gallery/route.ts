import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  getAllCollectionItems,
  sortByOrderAsc,
} from "@/lib/firebase/firestore-server";
import { gallerySchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";
import type { GalleryItem } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const items = sortByOrderAsc(
    await getAllCollectionItems<GalleryItem>("gallery")
  );
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const raw = await request.json();
    const parsed = gallerySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const docData = {
      ...parsed.data,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("gallery").add(docData);
    revalidatePublicPages();

    return NextResponse.json(
      { item: { id: docRef.id, ...docData } },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save gallery image." },
      { status: 500 }
    );
  }
}
