"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileText, Loader2, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { publicQuotationSchema } from "@/lib/validations/schemas";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { Product } from "@/types";
import type { z } from "zod";

type QuotationFormInput = z.input<typeof publicQuotationSchema>;
type QuotationFormValues = z.output<typeof publicQuotationSchema>;

interface QuotationFormClientProps {
  products: Product[];
  preselectedProductId?: string;
  whatsappInternational: string;
  primaryPhone: string;
}

export function QuotationFormClient({
  products,
  preselectedProductId = "",
  whatsappInternational,
  primaryPhone,
}: QuotationFormClientProps) {
  const matchedProduct = products.find((p) => p.id === preselectedProductId);
  const [submittedQuote, setSubmittedQuote] = useState<{
    referenceId: string;
    productName: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuotationFormInput, unknown, QuotationFormValues>({
    resolver: zodResolver(publicQuotationSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      email: "",
      productId: matchedProduct?.id || (products[0]?.id ?? "custom"),
      productName:
        matchedProduct?.name ||
        (products[0]?.name ?? "Custom Machinery Requirement"),
      quantity: 1,
      message: "",
    },
  });

  const selectedProductName = watch("productName");

  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const chosenId = e.target.value;
    setValue("productId", chosenId, { shouldValidate: true });
    if (chosenId === "custom") {
      setValue("productName", "Custom Machinery / Engineering Solution", {
        shouldValidate: true,
      });
    } else {
      const found = products.find((p) => p.id === chosenId);
      setValue("productName", found?.name || "", { shouldValidate: true });
    }
  };

  const onSubmit = async (values: QuotationFormValues) => {
    try {
      const res = await fetch("/api/public/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to submit quotation request.");
        return;
      }

      setSubmittedQuote({
        referenceId: data.referenceId,
        productName: values.productName,
      });
      toast.success("Quotation request submitted successfully.");
      reset({
        customerName: "",
        phone: "",
        email: "",
        productId: matchedProduct?.id || (products[0]?.id ?? "custom"),
        productName:
          matchedProduct?.name ||
          (products[0]?.name ?? "Custom Machinery Requirement"),
        quantity: 1,
        message: "",
      });
    } catch {
      toast.error("Network error submitting quotation. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-heading text-2xl font-extrabold text-brand-dark">
        Machine Quotation Request Form
      </h2>
      <p className="mt-1 text-sm text-ink-secondary">
        Select the machine you are interested in and provide your contact details to receive an official quotation.
      </p>

      {submittedQuote ? (
        <div className="mt-6 rounded-2xl border border-brand-primary/30 bg-brand-tint px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-primary shadow-sm">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-heading text-2xl font-extrabold text-brand-dark">
            Thank You!
          </h3>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-secondary">
            Your quotation request for{" "}
            <span className="font-semibold text-brand-dark">
              {submittedQuote.productName}
            </span>{" "}
            has been received (Ref:{" "}
            <span className="rounded border border-brand-light bg-white px-2 py-0.5 font-mono font-bold text-brand-dark">
              {submittedQuote.referenceId}
            </span>
            ).
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppUrl(
                whatsappInternational,
                submittedQuote.productName
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-secondary"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Follow Up on WhatsApp
            </a>
            <a
              href={buildTelHref(primaryPhone)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-xs font-semibold text-brand-dark hover:bg-brand-light"
            >
              <Phone className="h-4 w-4 shrink-0 text-brand-primary" />
              Call {primaryPhone}
            </a>
            <button
              type="button"
              onClick={() => setSubmittedQuote(null)}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-brand-primary/40 bg-white px-4 py-2.5 text-xs font-semibold text-brand-dark shadow-sm hover:bg-brand-light"
            >
              Send Another Request
            </button>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="q-customerName"
              className="block text-sm font-semibold text-brand-dark"
            >
              Customer Name <span className="text-red-600">*</span>
            </label>
            <input
              id="q-customerName"
              type="text"
              {...register("customerName")}
              placeholder="Your name or company name"
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.customerName ? (
              <p className="mt-1 text-xs text-red-600">
                {errors.customerName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="q-phone"
              className="block text-sm font-semibold text-brand-dark"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="q-phone"
              type="tel"
              {...register("phone")}
              placeholder="e.g. 070 333 3191"
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.phone ? (
              <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="q-email"
              className="block text-sm font-semibold text-brand-dark"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="q-email"
              type="email"
              {...register("email")}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="q-quantity"
              className="block text-sm font-semibold text-brand-dark"
            >
              Required Quantity <span className="text-red-600">*</span>
            </label>
            <input
              id="q-quantity"
              type="number"
              min={1}
              max={1000}
              {...register("quantity")}
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.quantity ? (
              <p className="mt-1 text-xs text-red-600">
                {errors.quantity.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="q-product"
            className="block text-sm font-semibold text-brand-dark"
          >
            Product / Machine <span className="text-red-600">*</span>
          </label>
          <select
            id="q-product"
            value={watch("productId")}
            onChange={handleProductChange}
            className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.category})
              </option>
            ))}
            <option value="custom">
              Custom Machinery / Engineering Requirement
            </option>
          </select>
          <input type="hidden" {...register("productId")} />
          <input type="hidden" {...register("productName")} />
          {errors.productId ? (
            <p className="mt-1 text-xs text-red-600">
              {errors.productId.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="q-message"
            className="block text-sm font-semibold text-brand-dark"
          >
            Message & Technical Requirements
          </label>
          <textarea
            id="q-message"
            rows={4}
            {...register("message")}
            placeholder="Specify any required dimensions, hydraulic specifications, delivery location, or workshop questions..."
            className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                Submit Quotation Request
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(
              whatsappInternational,
              selectedProductName || undefined
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/30 bg-brand-tint px-5 py-3.5 text-sm font-semibold text-brand-dark hover:bg-brand-light"
          >
            <MessageCircle className="h-4 w-4 text-brand-primary" />
            Ask via WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
