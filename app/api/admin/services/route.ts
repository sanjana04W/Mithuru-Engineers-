import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  getAllCollectionItems,
  sortByOrderAsc,
} from "@/lib/firebase/firestore-server";
import { serviceSchema } from "@/lib/validations/schemas";
import { revalidatePublicPages } from "@/lib/utils/revalidate";
import type { ServiceItem } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const services = sortByOrderAsc(
    await getAllCollectionItems<ServiceItem>("services")
  );
  return NextResponse.json({ services });
}

export async function POST(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const db = getAdminDb();
  if (!db) return serverUnavailableResponse();

  try {
    const raw = await request.json();
    const parsed = serviceSchema.safeParse(raw);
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
    const docData = {
      ...parsed.data,
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("services").add(docData);
    revalidatePublicPages();

    return NextResponse.json(
      { service: { id: docRef.id, ...docData } },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 }
    );
  }
}
