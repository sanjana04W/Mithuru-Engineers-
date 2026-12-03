import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import { deleteStorageObjectSafely } from "@/lib/firebase/storage-server";
import { gallerySchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const docRef = db.collection("gallery").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json(
      { error: "Gallery item not found." },
      { status: 404 }
    );
  }

  try {
    const raw = await request.json();
    const merged = { ...(existing.data() ?? {}), ...raw };
    const parsed = gallerySchema.safeParse(merged);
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

    await docRef.update(updated);
    revalidatePublicPages();

    return NextResponse.json({
      item: { id, ...(existing.data() ?? {}), ...updated },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update gallery item." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const docRef = db.collection("gallery").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json(
      { error: "Gallery item not found." },
      { status: 404 }
    );
  }

  try {
    const data = existing.data();
    await deleteStorageObjectSafely(data?.storagePath);
    await docRef.delete();
    revalidatePublicPages();

    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete gallery item." },
      { status: 500 }
    );
  }
}
