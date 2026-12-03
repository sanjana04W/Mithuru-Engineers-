import { randomUUID } from "crypto";
import { getAdminStorage, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export type StorageFolder = "products" | "services" | "gallery" | "branding";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageUpload(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return "Unsupported image format. Please upload JPEG, PNG, or WebP images.";
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return "Image file size exceeds the 5 MB limit.";
  }
  if (file.size === 0) {
    return "Uploaded file is empty.";
  }
  return null;
}

export async function uploadImageToStorage(
  file: File,
  folder: StorageFolder
): Promise<{ url: string; storagePath: string }> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error("Firebase Admin Storage is not configured.");
  }

  const storage = getAdminStorage();
  if (!storage) {
    throw new Error("Storage service unavailable.");
  }

  const bucket = storage.bucket();
  const ext =
    file.type === "image/png"
      ? "png"
      : file.type === "image/webp"
      ? "webp"
      : "jpg";

  const sanitizedName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .slice(0, 48);

  const uniqueToken = randomUUID();
  const storagePath = `${folder}/${Date.now()}-${sanitizedName || "image"}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const fileRef = bucket.file(storagePath);
  await fileRef.save(buffer, {
    metadata: {
      contentType: file.type,
      cacheControl: "public, max-age=31536000",
      metadata: {
        firebaseStorageDownloadTokens: uniqueToken,
      },
    },
  });

  const encodedPath = encodeURIComponent(storagePath);
  const url = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${uniqueToken}`;

  return { url, storagePath };
}

export async function deleteStorageObjectSafely(storagePath?: string): Promise<void> {
  if (!storagePath || !isFirebaseAdminConfigured()) return;
  // Never delete local static /images/... files from Firebase Storage
  if (storagePath.startsWith("/")) return;

  try {
    const storage = getAdminStorage();
    if (!storage) return;
    await storage.bucket().file(storagePath).delete({ ignoreNotFound: true });
  } catch {
    // Log silently and do not crash delete operations if remote object already missing
  }
}
