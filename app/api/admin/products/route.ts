import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  getAllCollectionItems,
  sortByCreatedDesc,
} from "@/lib/firebase/firestore-server";
import { productSchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const products = sortByCreatedDesc(
    await getAllCollectionItems<Product>("products")
  );
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const raw = await request.json();
    const parsed = productSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Ensure unique slug
    let slug = parsed.data.slug;
    const existing = await db
      .collection("products")
      .where("slug", "==", slug)
      .limit(1)
      .get();
    if (!existing.empty) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const now = new Date().toISOString();
    const docData = {
      ...parsed.data,
      slug,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("products").add(docData);
    revalidatePublicPages([`/products/${slug}`]);

    return NextResponse.json(
      { product: { id: docRef.id, ...docData } },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}
