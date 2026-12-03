import type { Metadata } from "next";
import { ProductCatalogClient } from "@/components/products/ProductCatalogClient";
import {
  getPublishedProducts,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Machinery Products",
  description:
    "Explore coir dust and fibre industrial machinery manufactured by Mithuru Engineers: grow bag machines, 5kg bale machines, brick & cube presses, cube drilling machines, and hydraulic presses.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, products, settings] = await Promise.all([
    searchParams,
    getPublishedProducts(),
    getWebsiteSettings(),
  ]);

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            Machinery Catalog
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            Our Machinery Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            Browse industrial machinery designed and manufactured for Sri Lanka&apos;s coir dust and fibre processing operations.
          </p>
        </div>
      </section>

      <section className="bg-brand-tint py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient
            initialProducts={products}
            initialCategory={category}
            whatsappInternational={settings.company.whatsappInternational}
          />
        </div>
      </section>
    </div>
  );
}
