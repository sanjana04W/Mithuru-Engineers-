import { NextResponse } from "next/server";
import {
  serverUnavailableResponse,
  unauthorizedResponse,
  verifyAdminRequest,
} from "@/lib/auth/verify-admin";
import { isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import {
  type StorageFolder,
  uploadImageToStorage,
  validateImageUpload,
} from "@/lib/firebase/storage-server";

const VALID_FOLDERS = new Set<StorageFolder>([
  "products",
  "services",
  "gallery",
  "branding",
  "journey",
]);

export async function POST(request: Request) {
  const ctx = await verifyAdminRequest(request);
  if (!ctx) return unauthorizedResponse();

  if (!isFirebaseAdminConfigured()) {
    return serverUnavailableResponse();
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = (formData.get("folder") as string | null) ?? "gallery";
    const folder: StorageFolder = VALID_FOLDERS.has(folderRaw as StorageFolder)
      ? (folderRaw as StorageFolder)
      : "gallery";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const validationError = validateImageUpload(file);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const uploaded = await uploadImageToStorage(file, folder);
    return NextResponse.json(uploaded, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to upload image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
