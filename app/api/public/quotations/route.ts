import { NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { publicQuotationSchema } from "@/lib/validations/schemas";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

function generateReferenceId(prefix: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`quotation:${ip}`, 8, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many quotation requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      { status: 429 }
    );
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Quotation service is not configured yet. Please contact us directly by phone or WhatsApp.",
      },
      { status: 503 }
    );
  }

  try {
    const raw = await request.json();
    const parsed = publicQuotationSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check all required quotation fields.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    // Verify product name from Firestore if matching document exists
    let resolvedProductName = parsed.data.productName;
    if (parsed.data.productId && parsed.data.productId !== "custom") {
      const productSnap = await db
        .collection("products")
        .doc(parsed.data.productId)
        .get();
      if (productSnap.exists) {
        const pData = productSnap.data();
        if (typeof pData?.name === "string" && pData.name.trim()) {
          resolvedProductName = pData.name;
        }
      }
    }

    const now = new Date().toISOString();
    const referenceId = generateReferenceId("QUO");

    const docData = {
      referenceId,
      customerName: parsed.data.customerName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      productId: parsed.data.productId,
      productName: resolvedProductName,
      quantity: parsed.data.quantity,
      message: parsed.data.message,
      status: "New",
      adminNotes: "",
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("quotations").add(docData);

    await db.collection("notifications").add({
      type: "quotation",
      title: `New Quotation: ${resolvedProductName}`,
      senderName: parsed.data.customerName,
      preview: `Qty: ${parsed.data.quantity}${parsed.data.message ? ` · ${parsed.data.message.slice(0, 90)}` : ""}`,
      referenceId,
      relatedId: docRef.id,
      href: "/admin/quotations",
      read: false,
      createdAt: now,
    });

    return NextResponse.json(
      {
        id: docRef.id,
        referenceId,
        message: "Quotation request submitted successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit quotation request. Please try again later." },
      { status: 500 }
    );
  }
}
