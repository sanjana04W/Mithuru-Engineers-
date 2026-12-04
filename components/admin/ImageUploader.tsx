"use client";

import { useState } from "react";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface ImageUploaderProps {
  folder: "products" | "services" | "gallery" | "branding" | "journey";
  label?: string;
  value?: string;
  onUploaded: (result: { url: string; storagePath: string }) => void;
  onClear?: () => void;
  multiple?: boolean;
  onMultipleUploaded?: (
    results: Array<{ url: string; storagePath: string; fileName: string }>
  ) => void;
}

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export function ImageUploader({
  folder,
  label = "Upload Image",
  value,
  onUploaded,
  onClear,
  multiple = false,
  onMultipleUploaded,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    for (const file of files) {
      if (!ALLOWED_TYPES.has(file.type)) {
        toast.error(`"${file.name}" is not a supported JPEG, PNG, or WebP image.`);
        e.target.value = "";
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`"${file.name}" exceeds the 5 MB file size limit.`);
        e.target.value = "";
        return;
      }
    }

    setUploading(true);
    setProgress(10);

    try {
      const results: Array<{
        url: string;
        storagePath: string;
        fileName: string;
      }> = [];

      for (let i = 0; i < files.length; i += 1) {
        const file = files[i]!;
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || `Failed to upload ${file.name}`);
        }

        results.push({
          url: data.url,
          storagePath: data.storagePath,
          fileName: file.name,
        });
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }

      if (multiple && onMultipleUploaded) {
        onMultipleUploaded(results);
      } else if (results[0]) {
        onUploaded({
          url: results[0].url,
          storagePath: results[0].storagePath,
        });
      }

      toast.success(
        files.length > 1
          ? `${files.length} images uploaded successfully.`
          : "Image uploaded successfully."
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      setProgress(0);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-brand-primary/40 bg-brand-tint px-4 py-2 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light">
          {uploading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-brand-primary" />
          ) : (
            <Upload className="h-4 w-4 shrink-0 text-brand-primary" />
          )}
          <span>{uploading ? `Uploading (${progress}%)` : label}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple={multiple}
            disabled={uploading}
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {value && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-surface-border px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-gray-50"
          >
            <X className="h-3.5 w-3.5 shrink-0" />
            Remove
          </button>
        ) : null}
      </div>

      {uploading ? (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-brand-light">
          <div
            className="h-full bg-brand-primary transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}

      {value && !multiple ? (
        <div
          className={`relative h-36 w-52 max-w-full overflow-hidden rounded-xl border border-surface-border ${
            folder === "branding" ? "bg-white p-2" : "bg-brand-tint"
          }`}
        >
          <img
            src={value}
            alt="Uploaded preview"
            className={`h-full w-full ${
              folder === "branding" ? "object-contain" : "object-cover"
            }`}
          />
        </div>
      ) : null}
    </div>
  );
}
