import { NextResponse } from "next/server";
import {
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import {
  getAllCollectionItems,
  sortByCreatedDesc,
} from "@/lib/firebase/firestore-server";
import type { Inquiry } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const inquiries = sortByCreatedDesc(
    await getAllCollectionItems<Inquiry>("inquiries")
  );
  return NextResponse.json({ inquiries });
}
