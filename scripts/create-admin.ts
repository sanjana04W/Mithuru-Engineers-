import fs from "fs";
import path from "path";

function loadEnvFiles() {
  for (const fileName of [".env.local", ".env"]) {
    const envPath = path.join(process.cwd(), fileName);
    if (!fs.existsSync(envPath)) continue;
    const content = fs.readFileSync(envPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      let val = trimmed.slice(eqIndex + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();

import { getAdminAuth, getAdminDb, isFirebaseAdminConfigured } from "../lib/firebase/admin";

async function main() {
  if (!isFirebaseAdminConfigured()) {
    console.error(
      "ERROR: Firebase Admin SDK is not configured. Fill out .env.local first."
    );
    process.exit(1);
  }

  const email = process.env.INITIAL_ADMIN_EMAIL || "admin@mithuruengineers.lk";
  const password = process.env.INITIAL_ADMIN_PASSWORD;
  const name = process.env.INITIAL_ADMIN_NAME || "Mithuru Engineers Admin";

  if (!password || password.length < 8) {
    console.error(
      "ERROR: Set INITIAL_ADMIN_PASSWORD (at least 8 characters) in .env.local."
    );
    process.exit(1);
  }

  const auth = getAdminAuth()!;
  const db = getAdminDb()!;

  let uid: string;
  try {
    const existing = await auth.getUserByEmail(email);
    uid = existing.uid;
    await auth.updateUser(uid, {
      password,
      displayName: name,
    });
    console.log(`Updated existing Firebase Auth user: ${email} (${uid})`);
  } catch {
    const created = await auth.createUser({
      email,
      password,
      displayName: name,
      emailVerified: true,
    });
    uid = created.uid;
    console.log(`Created new Firebase Auth user: ${email} (${uid})`);
  }

  const now = new Date().toISOString();
  await db.collection("admins").doc(uid).set(
    {
      uid,
      name,
      email,
      role: "super_admin",
      createdAt: now,
      updatedAt: now,
    },
    { merge: true }
  );

  console.log(`Registered administrator in Firestore admins/${uid}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to create admin:", err);
  process.exit(1);
});
