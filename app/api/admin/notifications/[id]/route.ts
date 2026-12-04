import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  const { id } = await context.params;
  const docRef = db.collection("notifications").doc(id);
  const existing = await docRef.get();
  if (!existing.exists) {
    return NextResponse.json(
      { error: "Notification not found." },
      { status: 404 }
    );
  }

  try {
    await docRef.update({
      read: true,
      readAt: new Date().toISOString(),
    });
    return NextResponse.json({ id, read: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to mark notification as read." },
      { status: 500 }
    );
  }
}
