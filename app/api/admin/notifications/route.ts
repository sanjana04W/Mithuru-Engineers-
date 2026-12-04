import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import type { AdminNotification } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const snapshot = await db
      .collection("notifications")
      .where("read", "==", false)
      .get();

    const notifications: AdminNotification[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        type: data.type === "quotation" ? "quotation" : "inquiry",
        title: String(data.title || "New Notification"),
        senderName: String(data.senderName || "Customer"),
        preview: String(data.preview || ""),
        referenceId: String(data.referenceId || ""),
        relatedId: String(data.relatedId || ""),
        href: String(data.href || "/admin/inquiries"),
        read: Boolean(data.read),
        createdAt: String(data.createdAt || ""),
      };
    });

    notifications.sort((a, b) =>
      (b.createdAt || "").localeCompare(a.createdAt || "")
    );

    return NextResponse.json({ notifications });
  } catch {
    return NextResponse.json(
      { error: "Failed to load notifications." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const snapshot = await db
      .collection("notifications")
      .where("read", "==", false)
      .get();

    if (snapshot.empty) {
      return NextResponse.json({ cleared: 0 });
    }

    const now = new Date().toISOString();
    const docs = snapshot.docs;
    for (let i = 0; i < docs.length; i += 400) {
      const batch = db.batch();
      for (const doc of docs.slice(i, i + 400)) {
        batch.update(doc.ref, { read: true, readAt: now });
      }
      await batch.commit();
    }

    return NextResponse.json({ cleared: docs.length });
  } catch {
    return NextResponse.json(
      { error: "Failed to mark notifications as read." },
      { status: 500 }
    );
  }
}
