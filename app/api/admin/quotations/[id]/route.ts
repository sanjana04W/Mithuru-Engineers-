import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import { adminQuotationUpdateSchema } from "@/lib/validations/schemas";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const docRef = db.collection("quotations").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json(
      { error: "Quotation request not found." },
      { status: 404 }
    );
  }

  try {
    const raw = await request.json();
    const parsed = adminQuotationUpdateSchema.safeParse(raw);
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
    return NextResponse.json({
      quotation: { id, ...(existing.data() ?? {}), ...updated },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update quotation." },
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
  const docRef = db.collection("quotations").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json(
      { error: "Quotation request not found." },
      { status: 404 }
    );
  }

  await docRef.delete();
  const notifSnap = await db
    .collection("notifications")
    .where("relatedId", "==", id)
    .get();
  if (!notifSnap.empty) {
    const batch = db.batch();
    notifSnap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
  return NextResponse.json({ deleted: true });
}
