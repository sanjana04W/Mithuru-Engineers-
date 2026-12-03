import { NextResponse } from "next/server";
import { getPublishedProducts } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;
  const featured = searchParams.get("featured") === "true";
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();

  let products = await getPublishedProducts({
    category,
    featuredOnly: featured,
  });

  if (search) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.shortDescription.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ products });
}
