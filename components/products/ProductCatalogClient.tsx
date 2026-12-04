"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Cog } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCT_CATEGORIES } from "@/lib/constants/defaults";
import type { Product } from "@/types";

interface ProductCatalogClientProps {
  initialProducts: Product[];
  initialCategory?: string;
  whatsappInternational: string;
}

export function ProductCatalogClient({
  initialProducts,
  initialCategory = "All",
  whatsappInternational,
}: ProductCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory &&
      (initialCategory === "All" ||
        PRODUCT_CATEGORIES.includes(initialCategory as (typeof PRODUCT_CATEGORIES)[number]))
      ? initialCategory
      : "All"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...PRODUCT_CATEGORIES];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return initialProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-surface-border bg-white p-4 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search machines by name or application..."
              className="w-full rounded-xl border border-surface-border bg-brand-tint/40 py-2.5 pl-10 pr-4 text-sm text-ink-main placeholder:text-ink-secondary focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-ink-secondary">
            <SlidersHorizontal className="h-4 w-4 text-brand-primary" />
            <span>
              Showing {filteredProducts.length} of {initialProducts.length} machines
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  active
                    ? "bg-brand-primary text-white shadow-sm"
                    : "border border-surface-border bg-brand-tint/60 text-brand-dark hover:bg-brand-light"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappInternational={whatsappInternational}
              showWhatsApp
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
          <Cog className="mx-auto h-10 w-10 text-brand-primary" />
          <h3 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Matching Machinery Found
          </h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-ink-secondary">
            Try selecting a different category or clearing your search filter, or contact us directly for custom machine builds.
          </p>
          {selectedCategory !== "All" || searchQuery ? (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
            >
              Reset Filters
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
