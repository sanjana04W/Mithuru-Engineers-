import { NextResponse } from "next/server";
import {
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import {
  getAllCollectionItems,
  sortByCreatedDesc,
} from "@/lib/firebase/firestore-server";
import type { Quotation } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  const quotations = sortByCreatedDesc(
    await getAllCollectionItems<Quotation>("quotations")
  );
  return NextResponse.json({ quotations });
}
