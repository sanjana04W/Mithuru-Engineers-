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

import { getAdminDb, isFirebaseAdminConfigured } from "../lib/firebase/admin";
import { DEFAULT_WEBSITE_SETTINGS } from "../lib/constants/defaults";
import { DEFAULT_SERVICES } from "../lib/constants/default-services";
import { LOCAL_GALLERY_ITEMS } from "../lib/constants/local-gallery";

async function seed() {
  if (!isFirebaseAdminConfigured()) {
    console.error(
      "ERROR: Firebase Admin SDK is not configured. Configure .env.local first."
    );
    process.exit(1);
  }

  const db = getAdminDb()!;
  const now = new Date().toISOString();

  // 1. Seed Website Settings
  await db
    .collection("websiteSettings")
    .doc("main")
    .set(
      {
        ...DEFAULT_WEBSITE_SETTINGS,
        updatedAt: now,
      },
      { merge: true }
    );
  console.log("Seeded websiteSettings/main");

  // 2. Seed Core Products (if collection is empty)
  const existingProducts = await db.collection("products").limit(1).get();
  if (existingProducts.empty) {
    const initialProducts = [
      {
        name: "Grow Bag Manufacturing Machine",
        slug: "grow-bag-manufacturing-machine",
        category: "Grow Bag Machines",
        shortDescription:
          "Industrial hydraulic compression machine designed for producing compressed coir dust grow bags.",
        description:
          "Manufactured by Mithuru Engineers for commercial coir processing operations, this Grow Bag Manufacturing Machine compresses prepared coir dust and fibre mixtures into uniform grow bag slabs ready for packaging. Built with heavy structural steel and hydraulic pressing components for dependable daily factory operation.",
        mainImage: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Designed specifically for coir dust grow bag compression",
          "Heavy-duty welded steel structural frame",
          "Hydraulic compression system for consistent slab density",
          "Serviceable components supported by Mithuru Engineers",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: "5kg Bale Manufacturing Machine",
        slug: "5kg-bale-manufacturing-machine",
        category: "5kg Bale Machines",
        shortDescription:
          "Heavy-duty hydraulic baling press engineered for compressing coir dust into 5kg export-ready bales.",
        description:
          "The 5kg Bale Manufacturing Machine from Mithuru Engineers provides reliable hydraulic compression for producing standard 5kg coir dust bales. Engineered for coir mills and export suppliers seeking sturdy, straightforward operation and local engineering support.",
        mainImage: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Engineered for 5kg coir dust bale production",
          "Robust vertical hydraulic press construction",
          "Consistent compression pressure across batches",
          "Backed by local hydraulic repair and parts support",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: "Coir Dust Brick Manufacturing Machine",
        slug: "coir-dust-brick-manufacturing-machine",
        category: "Coir Dust Brick Machines",
        shortDescription:
          "Precision hydraulic press manufactured for forming compact coir dust bricks.",
        description:
          "Our Coir Dust Brick Manufacturing Machine is built to compress coir dust into dense, uniform bricks for horticultural and commercial distribution. Constructed in our Narammala engineering workshop with durable hydraulic cylinders and mold chambers.",
        mainImage: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Uniform mold compression for coir dust bricks",
          "Reinforced steel platen and column structure",
          "Reliable hydraulic power unit integration",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: "Coir Dust Cube Manufacturing Machine",
        slug: "coir-dust-cube-manufacturing-machine",
        category: "Coir Dust Cube Machines",
        shortDescription:
          "Industrial machinery built for compressing coir dust into uniform propagation and growing cubes.",
        description:
          "Mithuru Engineers manufactures Coir Dust Cube Manufacturing Machines suited for producing uniform coir cubes used in horticulture and nursery applications. Built for practical operation and dependable hydraulic compression.",
        mainImage: "/images/machinery/4.%20Coir%20Dust%20Cube%20Manufacturing%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Purpose-built for coir dust cube forming",
          "Sturdy steel framing and accessible hydraulic layout",
          "Custom mold configurations available upon inquiry",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: "Cube Drilling Machine",
        slug: "cube-drilling-machine",
        category: "Cube Drilling Machines",
        shortDescription:
          "Dedicated drilling equipment engineered for accurate planting-hole drilling in compressed coir cubes.",
        description:
          "The Cube Drilling Machine from Mithuru Engineers provides clean, consistent drilling for compressed coir dust cubes. Designed to integrate smoothly alongside coir cube pressing workflows.",
        mainImage: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Consistent hole alignment for coir cubes",
          "Rigid steel frame built for industrial factory use",
          "Low-maintenance mechanical assembly",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: "Hydraulic Pressing Machine",
        slug: "hydraulic-pressing-machine",
        category: "Hydraulic Pressing Machines",
        shortDescription:
          "Versatile heavy-duty hydraulic pressing machine for coir processing and general industrial pressing.",
        description:
          "Mithuru Engineers designs and manufactures custom and standard Hydraulic Pressing Machines for coir dust compression and industrial workshop pressing applications. Supported by our full hydraulic engineering and repair team.",
        mainImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
        images: [],
        specifications: [],
        features: [
          "Heavy welded steel frame built for high pressing loads",
          "Reliable hydraulic power pack and control valves",
          "Custom press configurations tailored to factory needs",
        ],
        status: "Active",
        featured: true,
        createdAt: now,
        updatedAt: now,
      },
    ];

    for (const prod of initialProducts) {
      await db.collection("products").add(prod);
    }
    console.log(`Seeded ${initialProducts.length} initial products`);
  }

  // 3. Seed Core Services (if collection is empty)
  const existingServices = await db.collection("services").limit(1).get();
  if (existingServices.empty) {
    for (const svc of DEFAULT_SERVICES) {
      await db.collection("services").add({
        title: svc.title,
        slug: svc.slug,
        category: svc.category,
        shortDescription: svc.shortDescription,
        description: svc.description,
        image: svc.image,
        highlights: svc.highlights,
        status: svc.status,
        displayOrder: svc.displayOrder,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`Seeded ${DEFAULT_SERVICES.length} initial services`);
  }

  // 4. Seed Gallery Items (if collection is empty)
  const existingGallery = await db.collection("gallery").limit(1).get();
  if (existingGallery.empty) {
    for (const item of LOCAL_GALLERY_ITEMS) {
      await db.collection("gallery").add({
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        storagePath: item.storagePath,
        category: item.category,
        status: item.status,
        displayOrder: item.displayOrder,
        createdAt: now,
        updatedAt: now,
      });
    }
    console.log(`Seeded ${LOCAL_GALLERY_ITEMS.length} initial gallery items`);
  }

  console.log("Firestore seeding completed successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
