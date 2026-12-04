import { NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { publicInquirySchema } from "@/lib/validations/schemas";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

function generateReferenceId(prefix: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`inquiry:${ip}`, 8, 10 * 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      { status: 429 }
    );
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Inquiry service is not configured yet. Please contact us directly by phone or WhatsApp.",
      },
      { status: 503 }
    );
  }

  try {
    const raw = await request.json();
    const parsed = publicInquirySchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the form fields and try again.",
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

    const now = new Date().toISOString();
    const referenceId = generateReferenceId("INQ");

    const docData = {
      referenceId,
      customerName: parsed.data.customerName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      status: "New",
      adminNotes: "",
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("inquiries").add(docData);

    await db.collection("notifications").add({
      type: "inquiry",
      title: `New Message: ${parsed.data.subject}`,
      senderName: parsed.data.customerName,
      preview: parsed.data.message.slice(0, 120),
      referenceId,
      relatedId: docRef.id,
      href: "/admin/inquiries",
      read: false,
      createdAt: now,
    });

    return NextResponse.json(
      {
        id: docRef.id,
        referenceId,
        message: "Your inquiry has been submitted successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit inquiry at this time. Please try again later." },
      { status: 500 }
    );
  }
}
