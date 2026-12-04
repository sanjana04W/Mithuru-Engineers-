import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminAuth, getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import {
  ADMIN_SESSION_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  invalidateAdminAuthCache,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    admin: ctx.admin,
  });
}

export async function POST(request: Request) {
  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Firebase Admin SDK is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { idToken?: string };
    const idToken = body?.idToken?.trim();

    if (!idToken) {
      return NextResponse.json(
        { error: "Authentication token is required." },
        { status: 400 }
      );
    }

    const auth = getAdminAuth();
    const db = getAdminDb();
    if (!auth || !db) {
      return NextResponse.json(
        { error: "Authentication service unavailable." },
        { status: 503 }
      );
    }

    const decoded = await auth.verifyIdToken(idToken, true);
    const adminSnap = await db.collection("admins").doc(decoded.uid).get();

    if (!adminSnap.exists) {
      return NextResponse.json(
        { error: "Access denied. This account is not registered as an administrator." },
        { status: 403 }
      );
    }

    const adminData = adminSnap.data();
    if (adminData?.role !== "admin" && adminData?.role !== "super_admin") {
      return NextResponse.json(
        { error: "Access denied. Insufficient administrator permissions." },
        { status: 403 }
      );
    }

    const sessionCookie = await auth.createSessionCookie(idToken, {
      expiresIn: ADMIN_SESSION_MAX_AGE_SECONDS * 1000,
    });

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
    });

    return NextResponse.json({
      authenticated: true,
      admin: {
        uid: decoded.uid,
        name: adminData.name || "Administrator",
        email: adminData.email || decoded.email || "",
        role: adminData.role,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid or expired authentication credentials." },
      { status: 401 }
    );
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  const existingCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (existingCookie) {
    invalidateAdminAuthCache(undefined, existingCookie);
  }
  cookieStore.delete(ADMIN_SESSION_COOKIE_NAME);
  return NextResponse.json({ authenticated: false });
}
