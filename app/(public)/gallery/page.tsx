import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { getPublishedGallery } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View machinery, workshop manufacturing, coir dust products, bricks, cubes, hydraulic works, and completed projects by Mithuru Engineers.",
};

export default async function GalleryPage() {
  const items = await getPublishedGallery();

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            Visual Portfolio
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            Machinery & Workshop Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            Explore our manufactured machines, hydraulic systems, coir dust products, and engineering workshop work.
          </p>
        </div>
      </section>

      <section className="bg-brand-tint py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient items={items} />
        </div>
      </section>
    </div>
  );
}
