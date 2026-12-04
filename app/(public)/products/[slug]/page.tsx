import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import {
  getProductBySlug,
  getRelatedProducts,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.mainImage ? [{ url: product.mainImage }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getWebsiteSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.id, product.category, 3);
  const whatsappUrl = buildWhatsAppUrl(
    settings.company.whatsappInternational,
    product.name
  );
  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    category: product.category,
    image: [product.mainImage, ...product.images].filter(Boolean),
    manufacturer: {
      "@type": "Organization",
      name: settings.company.name,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb Strip */}
      <div className="border-b border-surface-border bg-brand-tint">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-medium text-ink-secondary sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-brand-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-primary">
            Products
          </Link>
          <span>/</span>
          <span className="truncate font-semibold text-brand-dark">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-brand-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Machinery
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <ProductImageGallery
              productName={product.name}
              mainImage={product.mainImage}
              additionalImages={product.images}
            />

            <div>
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                {product.category}
              </span>

              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-ink-secondary whitespace-pre-line">
                {product.description}
              </p>

              {/* Features (when provided) */}
              {product.features && product.features.length > 0 ? (
                <div className="mt-6 rounded-2xl border border-brand-light bg-brand-tint p-5">
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-dark">
                    Key Highlights
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                        <span className="text-sm text-ink-main">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Specifications (when provided) */}
              {product.specifications && product.specifications.length > 0 ? (
                <div className="mt-6 overflow-hidden rounded-2xl border border-surface-border">
                  <div className="bg-brand-dark px-5 py-3">
                    <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                      Technical Specifications
                    </h2>
                  </div>
                  <dl className="divide-y divide-surface-border bg-white">
                    {product.specifications.map((spec, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wide text-ink-secondary sm:text-sm sm:normal-case">
                          {spec.label}
                        </dt>
                        <dd className="text-sm font-medium text-ink-main sm:col-span-2">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {/* Inquiry CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/quote?product=${encodeURIComponent(product.id)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary sm:flex-none sm:px-6 sm:py-3.5"
                >
                  <FileText className="h-4 w-4 shrink-0" />
                  Request a Quotation
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-brand-primary bg-brand-tint px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light sm:flex-none sm:px-6 sm:py-3.5"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-primary" />
                  WhatsApp Inquiry
                </a>

                <a
                  href={buildTelHref(primaryPhone)}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-surface-border bg-white px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-tint sm:py-3.5"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-primary" />
                  Call {primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 ? (
        <section className="border-t border-surface-border bg-brand-tint py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-brand-dark">
              Related Machinery
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  whatsappInternational={settings.company.whatsappInternational}
                  showWhatsApp
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
