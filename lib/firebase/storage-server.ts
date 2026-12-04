import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";
import { getAdminStorage, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export type StorageFolder =
  | "products"
  | "services"
  | "gallery"
  | "branding"
  | "journey";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const LOCAL_UPLOAD_ROOT = path.resolve(process.cwd(), "uploads");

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

async function saveImageLocally(
  buffer: Buffer,
  folder: StorageFolder,
  fileName: string
): Promise<{ url: string; storagePath: string }> {
  const folderDir = path.resolve(LOCAL_UPLOAD_ROOT, folder);
  await fs.mkdir(folderDir, { recursive: true });
  const targetPath = path.resolve(folderDir, fileName);
  await fs.writeFile(targetPath, buffer);
  const publicUrl = `/api/uploads/${folder}/${fileName}`;
  return { url: publicUrl, storagePath: publicUrl };
}

export async function uploadImageToStorage(
  file: File,
  folder: StorageFolder
): Promise<{ url: string; storagePath: string }> {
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

  const fileName = `${Date.now()}-${sanitizedName || "image"}.${ext}`;
  const storagePath = `${folder}/${fileName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (isFirebaseAdminConfigured()) {
    const storage = getAdminStorage();
    if (storage) {
      try {
        const bucket = storage.bucket();
        const [bucketExists] = await bucket.exists();
        if (bucketExists) {
          const uniqueToken = randomUUID();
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
      } catch {
        // Fall back to local disk upload storage when Firebase Storage bucket is not provisioned
      }
    }
  }

  return saveImageLocally(buffer, folder, fileName);
}

export async function deleteStorageObjectSafely(storagePath?: string): Promise<void> {
  if (!storagePath) return;

  // Delete locally uploaded files stored under /api/uploads/<folder>/<fileName>
  if (storagePath.startsWith("/api/uploads/")) {
    const rel = storagePath.slice("/api/uploads/".length);
    const segments = rel.split("/").filter((s) => s && s !== "." && s !== "..");
    if (segments.length === 2) {
      const targetPath = path.resolve(LOCAL_UPLOAD_ROOT, ...segments);
      if (targetPath.startsWith(LOCAL_UPLOAD_ROOT + path.sep)) {
        await fs.unlink(targetPath).catch(() => undefined);
      }
    }
    return;
  }

  // Never delete local static /images/... files from Firebase Storage
  if (storagePath.startsWith("/") || !isFirebaseAdminConfigured()) return;

  try {
    const storage = getAdminStorage();
    if (!storage) return;
    await storage.bucket().file(storagePath).delete({ ignoreNotFound: true });
  } catch {
    // Log silently and do not crash delete operations if remote object already missing
  }
}
