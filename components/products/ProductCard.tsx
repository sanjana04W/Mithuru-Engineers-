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
        <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-brand-dark/90 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-heading text-sm font-bold leading-snug text-brand-dark transition-colors group-hover:text-brand-primary sm:text-lg">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:line-clamp-3 sm:text-sm">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex flex-col gap-1.5 border-t border-surface-border pt-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 sm:pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-brand-dark/20 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-brand-dark transition-colors hover:bg-brand-tint sm:flex-1 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            View Details
            <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
          </Link>
          <div className="flex items-center gap-1.5 sm:flex-1">
            <Link
              href={`/quote?product=${encodeURIComponent(product.id)}`}
              className="inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-brand-primary px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-brand-secondary sm:px-3.5 sm:py-2 sm:text-xs"
            >
              <FileText className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              Request Quote
            </Link>
            {showWhatsApp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Inquire about ${product.name} on WhatsApp`}
                className="inline-flex shrink-0 items-center justify-center rounded-lg border border-brand-primary/30 bg-brand-tint p-1.5 text-brand-secondary transition-colors hover:bg-brand-light sm:p-2"
                title="Inquire via WhatsApp"
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
