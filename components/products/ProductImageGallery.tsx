"use client";

import { useState } from "react";

interface ProductImageGalleryProps {
  productName: string;
  mainImage: string;
  additionalImages: string[];
}

export function ProductImageGallery({
  productName,
  mainImage,
  additionalImages,
}: ProductImageGalleryProps) {
  const allImages = Array.from(
    new Set([mainImage, ...additionalImages].filter(Boolean))
  );
  const [activeImage, setActiveImage] = useState(
    allImages[0] || "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
  );

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-surface-border bg-brand-tint shadow-soft">
        <img
          src={activeImage}
          alt={productName}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      {allImages.length > 1 ? (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {allImages.map((img, idx) => {
            const selected = img === activeImage;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`overflow-hidden rounded-xl border-2 transition-all ${
                  selected
                    ? "border-brand-primary ring-2 ring-brand-primary/30"
                    : "border-surface-border hover:border-brand-primary/50"
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} view ${idx + 1}`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
