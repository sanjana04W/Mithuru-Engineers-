import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import type { AdminUser } from "@/types";

export const ADMIN_SESSION_COOKIE_NAME = "mithuru_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 5; // 5 days

export interface VerifiedAdminContext {
  uid: string;
  email: string;
  admin: AdminUser;
}

/**
 * Verifies the Firebase session cookie (or Authorization Bearer ID token)
 * AND confirms the user has an active record in the Firestore `admins` collection.
 */
export async function verifyAdminRequest(
  request?: Request
): Promise<VerifiedAdminContext | null> {
  if (!isFirebaseAdminConfigured()) return null;

  const auth = getAdminAuth();
  const db = getAdminDb();
  if (!auth || !db) return null;

  let decodedUid: string | null = null;
  let decodedEmail: string | null = null;

  // 1. Try Authorization: Bearer <idToken> header if provided
  if (request) {
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const idToken = authHeader.slice(7).trim();
      if (idToken) {
        try {
          const decoded = await auth.verifyIdToken(idToken, true);
          decodedUid = decoded.uid;
          decodedEmail = decoded.email ?? null;
        } catch {
          return null;
        }
      }
    }
  }

  // 2. Fall back to HttpOnly session cookie
  if (!decodedUid) {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) return null;

    try {
      const decoded = await auth.verifySessionCookie(sessionCookie, true);
      decodedUid = decoded.uid;
      decodedEmail = decoded.email ?? null;
    } catch {
      return null;
    }
  }

  if (!decodedUid) return null;

  try {
    const adminSnap = await db.collection("admins").doc(decodedUid).get();
    if (!adminSnap.exists) return null;

    const data = adminSnap.data() as Omit<AdminUser, "uid">;
    if (data.role !== "admin" && data.role !== "super_admin") return null;

    return {
      uid: decodedUid,
      email: decodedEmail ?? data.email,
      admin: {
        uid: decodedUid,
        name: data.name || "Administrator",
        email: data.email || decodedEmail || "",
        role: data.role,
        createdAt: data.createdAt || new Date().toISOString(),
        updatedAt: data.updatedAt || new Date().toISOString(),
      },
    };
  } catch {
    return null;
  }
}

export function unauthorizedResponse(message = "Unauthorized access") {
  return NextResponse.json({ error: message }, { status: 401 });
}

export function serverUnavailableResponse(
  message = "Firebase Admin SDK is not configured on the server"
) {
  return NextResponse.json({ error: message }, { status: 503 });
}
