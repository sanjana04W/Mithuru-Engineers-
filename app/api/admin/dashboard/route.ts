import { NextResponse } from "next/server";
import {
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import {
  getAllCollectionItems,
  sortByCreatedDesc,
} from "@/lib/firebase/firestore-server";
import type {
  GalleryItem,
  Inquiry,
  Product,
  Quotation,
  ServiceItem,
} from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  try {
    const [products, services, gallery, inquiries, quotations] =
      await Promise.all([
        getAllCollectionItems<Product>("products"),
        getAllCollectionItems<ServiceItem>("services"),
        getAllCollectionItems<GalleryItem>("gallery"),
        getAllCollectionItems<Inquiry>("inquiries"),
        getAllCollectionItems<Quotation>("quotations"),
      ]);

    const sortedProducts = sortByCreatedDesc(products);
    const sortedInquiries = sortByCreatedDesc(inquiries);
    const sortedQuotations = sortByCreatedDesc(quotations);

    const stats = {
      totalProducts: products.length,
      activeProducts: products.filter((p) => p.status === "Active").length,
      totalServices: services.length,
      totalGalleryImages: gallery.length,
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === "New").length,
      pendingInquiries: inquiries.filter(
        (i) => i.status === "New" || i.status === "Contacted" || i.status === "In Progress"
      ).length,
      totalQuotations: quotations.length,
      newQuotations: quotations.filter((q) => q.status === "New").length,
    };

    // Inquiry status breakdown
    const inquiryStatusCounts = [
      "New",
      "Contacted",
      "In Progress",
      "Completed",
      "Cancelled",
    ].map((status) => ({
      status,
      count: inquiries.filter((i) => i.status === status).length,
    }));

    // Monthly inquiries + quotations for the last 6 months
    const now = new Date();
    const monthlyMap = new Map<
      string,
      { month: string; inquiries: number; quotations: number }
    >();

    for (let offset = 5; offset >= 0; offset -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
      monthlyMap.set(key, { month: label, inquiries: 0, quotations: 0 });
    }

    for (const item of inquiries) {
      if (!item.createdAt) continue;
      const key = item.createdAt.slice(0, 7);
      const entry = monthlyMap.get(key);
      if (entry) entry.inquiries += 1;
    }

    for (const item of quotations) {
      if (!item.createdAt) continue;
      const key = item.createdAt.slice(0, 7);
      const entry = monthlyMap.get(key);
      if (entry) entry.quotations += 1;
    }

    return NextResponse.json({
      stats,
      inquiryStatusCounts,
      monthlyData: Array.from(monthlyMap.values()),
      recentInquiries: sortedInquiries.slice(0, 5),
      recentQuotations: sortedQuotations.slice(0, 5),
      recentProducts: sortedProducts.slice(0, 5),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to load dashboard overview data." },
      { status: 500 }
    );
  }
}
