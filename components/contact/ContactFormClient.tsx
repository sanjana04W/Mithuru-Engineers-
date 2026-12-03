"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { publicInquirySchema } from "@/lib/validations/schemas";
import type { z } from "zod";

type InquiryFormValues = z.infer<typeof publicInquirySchema>;

export function ContactFormClient({
  defaultSubject = "",
}: {
  defaultSubject?: string;
}) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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
      subject: defaultSubject,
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
        toast.error(data.error || "Failed to submit inquiry.");
        return;
      }

      setSubmittedRef(data.referenceId || "Submitted");
      toast.success("Your inquiry has been sent to Mithuru Engineers.");
      reset({
        customerName: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      toast.error("Network error while sending inquiry. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-heading text-2xl font-extrabold text-brand-dark">
        Send Us an Inquiry
      </h2>
      <p className="mt-1 text-sm text-ink-secondary">
        Fill out the form below and our engineering team will respond promptly.
      </p>

      {submittedRef ? (
        <div className="mt-6 rounded-xl border border-brand-primary/30 bg-brand-tint p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" />
            <div>
              <h3 className="font-heading text-base font-bold text-brand-dark">
                Inquiry Received
              </h3>
              <p className="mt-1 text-sm text-ink-main">
                Thank you for contacting Mithuru Engineers. Your reference ID is{" "}
                <span className="font-mono font-bold text-brand-dark">
                  {submittedRef}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-3 text-xs font-semibold text-brand-primary hover:underline"
              >
                Submit another inquiry
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="customerName"
              className="block text-sm font-semibold text-brand-dark"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="customerName"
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
              htmlFor="phone"
              className="block text-sm font-semibold text-brand-dark"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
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
              htmlFor="email"
              className="block text-sm font-semibold text-brand-dark"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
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
              htmlFor="subject"
              className="block text-sm font-semibold text-brand-dark"
            >
              Subject <span className="text-red-600">*</span>
            </label>
            <input
              id="subject"
              type="text"
              {...register("subject")}
              placeholder="Machinery inquiry or service request"
              className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
            {errors.subject ? (
              <p className="mt-1 text-xs text-red-600">
                {errors.subject.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-brand-dark"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            placeholder="Tell us about your machinery requirements, production needs, or repair inquiry..."
            className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Inquiry
            </>
          )}
        </button>
      </form>
    </div>
  );
}
