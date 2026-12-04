import Link from "next/link";
import { ArrowRight, FileText, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  whatsappInternational: string;
  showWhatsApp?: boolean;
}

export function ProductCard({
  product,
  whatsappInternational,
  showWhatsApp = false,
}: ProductCardProps) {
  const whatsappHref = buildWhatsAppUrl(whatsappInternational, product.name);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-brand-tint"
      >
        <img
          src={product.mainImage || "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-brand-dark/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-heading text-lg font-bold text-brand-dark transition-colors group-hover:text-brand-primary">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-secondary">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-surface-border pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-dark/20 bg-white px-3.5 py-2 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-tint"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/quote?product=${encodeURIComponent(product.id)}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-secondary"
          >
            <FileText className="h-3.5 w-3.5" />
            Request a Quote
          </Link>
          {showWhatsApp ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire about ${product.name} on WhatsApp`}
              className="inline-flex items-center justify-center rounded-lg border border-brand-primary/30 bg-brand-tint p-2 text-brand-secondary transition-colors hover:bg-brand-light"
              title="Inquire via WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
