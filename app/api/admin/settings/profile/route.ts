import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  invalidateAdminAuthCache,
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";
import { adminProfileUpdateSchema } from "@/lib/validations/schemas";

export async function PATCH(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  const auth = getAdminAuth();
  if (!db || !auth) return serverUnavailableResponse();

  try {
    const raw = await request.json();
    const parsed = adminProfileUpdateSchema.safeParse(raw);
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
    await db
      .collection("admins")
      .doc(ctx.uid)
      .set(
        {
          name: parsed.data.name,
          updatedAt: now,
        },
        { merge: true }
      );

    await auth.updateUser(ctx.uid, { displayName: parsed.data.name });
    invalidateAdminAuthCache(ctx.uid);
    revalidatePath("/admin", "layout");

    return NextResponse.json({
      admin: {
        ...ctx.admin,
        name: parsed.data.name,
        updatedAt: now,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update admin profile." },
      { status: 500 }
    );
  }
}
