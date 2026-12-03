import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import { deleteStorageObjectSafely } from "@/lib/firebase/storage-server";
import { productSchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const doc = await db.collection("products").doc(id).get();
  if (!doc.exists) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ product: { id: doc.id, ...doc.data() } });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const docRef = db.collection("products").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  try {
    const raw = await request.json();
    const existingData = existing.data() ?? {};

    // Support partial updates (e.g., quick toggle status/featured) or full edits
    const merged = {
      ...existingData,
      ...raw,
    };

    const parsed = productSchema.safeParse(merged);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Check slug conflict with other docs
    if (parsed.data.slug !== existingData.slug) {
      const slugMatch = await db
        .collection("products")
        .where("slug", "==", parsed.data.slug)
        .limit(1)
        .get();
      if (!slugMatch.empty && slugMatch.docs[0]?.id !== id) {
        return NextResponse.json(
          { error: "Another product already uses this slug." },
          { status: 409 }
        );
      }
    }

    const updated = {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };

    await docRef.update(updated);
    revalidatePublicPages([
      `/products/${parsed.data.slug}`,
      ...(existingData.slug ? [`/products/${existingData.slug}`] : []),
    ]);

    return NextResponse.json({ product: { id, ...existingData, ...updated } });
  } catch {
    return NextResponse.json(
      { error: "Failed to update product." },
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
  const docRef = db.collection("products").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  try {
    const data = existing.data();
    const pathsToDelete = [
      data?.mainImagePath,
      ...(Array.isArray(data?.imagePaths) ? data.imagePaths : []),
    ].filter((p): p is string => typeof p === "string" && p.length > 0);

    await Promise.all(pathsToDelete.map((p) => deleteStorageObjectSafely(p)));
    await docRef.delete();

    revalidatePublicPages(
      data?.slug ? [`/products/${data.slug}`] : []
    );

    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
