import { createHash } from "crypto";
import { cache } from "react";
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

const SESSION_CACHE_TTL_MS = 60 * 1000; // 60s short TTL cache for verified session cookies
const MAX_CACHE_ENTRIES = 100;

interface CachedSessionEntry {
  ctx: VerifiedAdminContext;
  expiresAt: number;
}

const sessionCache = new Map<string, CachedSessionEntry>();

function hashCookie(cookie: string): string {
  return createHash("sha256").update(cookie).digest("hex");
}

export function invalidateAdminAuthCache(uid?: string, sessionCookie?: string) {
  if (sessionCookie) {
    sessionCache.delete(hashCookie(sessionCookie));
  }
  if (uid) {
    for (const [key, entry] of sessionCache.entries()) {
      if (entry.ctx.uid === uid) {
        sessionCache.delete(key);
      }
    }
  }
}

async function resolveAdminByUid(
  uid: string,
  decodedEmail: string | null
): Promise<VerifiedAdminContext | null> {
  const db = getAdminDb();
  if (!db) return null;

  try {
    const adminSnap = await db.collection("admins").doc(uid).get();
    if (!adminSnap.exists) return null;

    const data = adminSnap.data() as Omit<AdminUser, "uid">;
    if (data.role !== "admin" && data.role !== "super_admin") return null;

    return {
      uid,
      email: decodedEmail ?? data.email,
      admin: {
        uid,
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

async function verifySessionCookieCached(
  sessionCookie: string
): Promise<VerifiedAdminContext | null> {
  const cacheKey = hashCookie(sessionCookie);
  const now = Date.now();
  const cached = sessionCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.ctx;
  }
  if (cached) {
    sessionCache.delete(cacheKey);
  }

  const auth = getAdminAuth();
  if (!auth) return null;

  try {
    const decoded = await auth.verifySessionCookie(sessionCookie, true);
    const ctx = await resolveAdminByUid(decoded.uid, decoded.email ?? null);
    if (!ctx) return null;

    if (sessionCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = sessionCache.keys().next().value;
      if (oldestKey) sessionCache.delete(oldestKey);
    }
    sessionCache.set(cacheKey, {
      ctx,
      expiresAt: now + SESSION_CACHE_TTL_MS,
    });
    return ctx;
  } catch {
    return null;
  }
}

const verifyCookieAdminCached = cache(async () => {
  if (!isFirebaseAdminConfigured()) return null;
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;
  return verifySessionCookieCached(sessionCookie);
});

/**
 * Verifies the Firebase session cookie (or Authorization Bearer ID token)
 * AND confirms the user has an active record in the Firestore `admins` collection.
 */
export async function verifyAdminRequest(
  request?: Request
): Promise<VerifiedAdminContext | null> {
  if (!request) {
    return verifyCookieAdminCached();
  }

  if (!isFirebaseAdminConfigured()) return null;

  const auth = getAdminAuth();
  if (!auth) return null;

  // 1. Try Authorization: Bearer <idToken> header if provided
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const idToken = authHeader.slice(7).trim();
    if (idToken) {
      try {
        const decoded = await auth.verifyIdToken(idToken, true);
        return resolveAdminByUid(decoded.uid, decoded.email ?? null);
      } catch {
        return null;
      }
    }
  }

  // 2. Fall back to HttpOnly session cookie (cached for fast navigation)
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;
  return verifySessionCookieCached(sessionCookie);
}

export function unauthorizedResponse(message = "Unauthorized access") {
  return NextResponse.json({ error: message }, { status: 401 });
}

export function serverUnavailableResponse(
  message = "Firebase Admin SDK is not configured on the server"
) {
  return NextResponse.json({ error: message }, { status: 503 });
}
