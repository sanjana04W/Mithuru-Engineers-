import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import {
  getPublishedGallery,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.galleryPage.heroTitle,
    description: settings.galleryPage.heroSubtitle,
  };
}

export default async function GalleryPage() {
  const [items, settings] = await Promise.all([
    getPublishedGallery(),
    getWebsiteSettings(),
  ]);

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            {settings.galleryPage.heroBadge}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            {settings.galleryPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            {settings.galleryPage.heroSubtitle}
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
