"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { publicInquirySchema } from "@/lib/validations/schemas";
import type { z } from "zod";

type InquiryFormValues = z.infer<typeof publicInquirySchema>;

const SERVICE_OPTIONS = [
  "Grow Bag Manufacturing Machine",
  "5kg Bale Manufacturing Machine",
  "Coir Dust Brick Manufacturing Machine",
  "Coir Dust Cube Manufacturing Machine",
  "Cube Drilling Machine",
  "Industrial Pressing Machine",
  "Machinery Repair",
  "Hydraulic Works",
  "Other",
] as const;

interface ServiceInquiryFormClientProps {
  whatsappInternational: string;
  whatsappNumber: string;
}

export function ServiceInquiryFormClient({
  whatsappInternational,
  whatsappNumber,
}: ServiceInquiryFormClientProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const whatsappUrl = buildWhatsAppUrl(
    whatsappInternational,
    undefined,
    "Hello Mithuru Engineers, I would like to inquire about your machinery manufacturing and engineering services."
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(publicInquirySchema),
    defaultValues: {
      customerName: "",
      phone: "",
      email: "",
      subject: SERVICE_OPTIONS[0],
      message: "",
    },
  });

  const onSubmit = async (values: InquiryFormValues) => {
    try {
      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to submit service inquiry.");
        return;
      }

      setSubmittedRef(data.referenceId || "Submitted");
      toast.success("Thank you! Your service inquiry has been sent.");
      reset({
        customerName: "",
        phone: "",
        email: "",
        subject: SERVICE_OPTIONS[0],
        message: "",
      });
    } catch {
      toast.error("Network error while sending inquiry. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
      {submittedRef ? (
        <div className="rounded-2xl border border-brand-primary/30 bg-brand-tint px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-primary shadow-sm">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-heading text-2xl font-extrabold text-brand-dark">
            Thank You!
          </h3>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-secondary">
            Your service inquiry has been received (Ref:{" "}
            <span className="font-mono font-bold text-brand-dark">
              {submittedRef}
            </span>
            ). You can also chat with us directly on{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-secondary underline decoration-brand-primary/40 hover:text-brand-primary"
            >
              WhatsApp at {whatsappNumber}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-brand-primary/40 bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark shadow-sm transition-colors hover:bg-brand-light"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="svc-customerName"
                className="block text-sm font-semibold text-brand-dark"
              >
                Customer Name <span className="text-red-600">*</span>
              </label>
              <input
                id="svc-customerName"
                type="text"
                {...register("customerName")}
                placeholder="Your full name"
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
                htmlFor="svc-phone"
                className="block text-sm font-semibold text-brand-dark"
              >
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="svc-phone"
                type="tel"
                {...register("phone")}
                placeholder="e.g. 077 123 4567"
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
                htmlFor="svc-email"
                className="block text-sm font-semibold text-brand-dark"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="svc-email"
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
                htmlFor="svc-serviceRequired"
                className="block text-sm font-semibold text-brand-dark"
              >
                Service Required <span className="text-red-600">*</span>
              </label>
              <select
                id="svc-serviceRequired"
                {...register("subject")}
                className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.subject ? (
                <p className="mt-1 text-xs text-red-600">
                  {errors.subject.message}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="svc-message"
              className="block text-sm font-semibold text-brand-dark"
            >
              Message <span className="text-red-600">*</span>
            </label>
            <textarea
              id="svc-message"
              rows={4}
              {...register("message")}
              placeholder="Describe the machine, repair issue, or hydraulic engineering requirement..."
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.message ? (
              <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                  Sending Inquiry...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 shrink-0" />
                  Submit Service Inquiry
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-brand-primary/40 bg-brand-tint px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-brand-primary" />
              WhatsApp Inquiry ({whatsappNumber})
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
