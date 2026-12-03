import fs from "fs";
import path from "path";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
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

loadEnvLocal();

import { getAdminDb, isFirebaseAdminConfigured } from "../lib/firebase/admin";
import { DEFAULT_WEBSITE_SETTINGS } from "../lib/constants/defaults";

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
        mainImage: "/images/machinery/machine-growbag.svg",
        images: ["/images/machinery/coir-products.svg"],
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
        mainImage: "/images/machinery/machine-bale.svg",
        images: ["/images/machinery/coir-products.svg"],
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
        mainImage: "/images/machinery/machine-brick.svg",
        images: ["/images/machinery/coir-products.svg"],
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
        mainImage: "/images/machinery/machine-cube.svg",
        images: ["/images/machinery/coir-products.svg"],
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
        mainImage: "/images/machinery/machine-cube.svg",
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
        mainImage: "/images/machinery/machine-hydraulic.svg",
        images: ["/images/machinery/hero-machinery.svg"],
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
    const initialServices = [
      {
        title: "Industrial Machinery Manufacturing",
        slug: "industrial-machinery-manufacturing",
        category: "Manufacturing",
        shortDescription:
          "Custom fabrication and assembly of industrial machines built to practical factory specifications.",
        description:
          "Mithuru Engineers manufactures heavy-duty industrial machines from structural steel fabrication through final mechanical and hydraulic assembly at our Narammala workshop.",
        image: "/images/machinery/about-workshop.svg",
        highlights: [
          "Custom machine fabrication",
          "Structural steel welding & machining",
          "Factory-tested assembly",
        ],
        status: "Active",
        displayOrder: 1,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Coir Dust & Fibre Machinery Solutions",
        slug: "coir-dust-fibre-machinery-solutions",
        category: "Coir Industry",
        shortDescription:
          "Complete machinery solutions for grow bags, 5kg bales, coir dust bricks, cubes, and cube drilling.",
        description:
          "We specialize in manufacturing machinery for every core stage of coir dust compression and preparation, helping Sri Lankan coir processors scale reliable production.",
        image: "/images/machinery/machine-growbag.svg",
        highlights: [
          "Grow bag & 5kg bale presses",
          "Brick & cube compression systems",
          "Cube drilling units",
        ],
        status: "Active",
        displayOrder: 2,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Hydraulic Pressing Solutions",
        slug: "hydraulic-pressing-solutions",
        category: "Hydraulics",
        shortDescription:
          "Purpose-built hydraulic press systems engineered for consistent compression force and reliability.",
        description:
          "From high-pressure baling presses to custom industrial hydraulic presses, we build hydraulic pressing machinery matched to your production material and press dimensions.",
        image: "/images/machinery/machine-hydraulic.svg",
        highlights: [
          "Custom press sizing",
          "Hydraulic power pack integration",
          "Heavy steel frame construction",
        ],
        status: "Active",
        displayOrder: 3,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Industrial Machinery Repair & Maintenance",
        slug: "industrial-machinery-repair-maintenance",
        category: "Repair & Support",
        shortDescription:
          "Mechanical troubleshooting, component replacement, and preventive maintenance for factory machines.",
        description:
          "Keep your production lines running smoothly with practical repair and maintenance services from Mithuru Engineers. We inspect, overhaul, and restore worn industrial machinery.",
        image: "/images/machinery/about-workshop.svg",
        highlights: [
          "Mechanical fault diagnosis",
          "Component fabrication & replacement",
          "Preventive servicing",
        ],
        status: "Active",
        displayOrder: 4,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "All Kinds of Hydraulic Works",
        slug: "all-kinds-of-hydraulic-works",
        category: "Hydraulics",
        shortDescription:
          "Hydraulic cylinder servicing, seal replacement, power pack repairs, and hydraulic system works.",
        description:
          "Our workshop handles all kinds of industrial hydraulic works, including hydraulic cylinder repairs, pressure testing, valve servicing, and custom hydraulic line setups.",
        image: "/images/machinery/machine-hydraulic.svg",
        highlights: [
          "Hydraulic cylinder servicing",
          "Power pack & valve maintenance",
          "Custom hydraulic installations",
        ],
        status: "Active",
        displayOrder: 5,
        createdAt: now,
        updatedAt: now,
      },
    ];

    for (const svc of initialServices) {
      await db.collection("services").add(svc);
    }
    console.log(`Seeded ${initialServices.length} initial services`);
  }

  // 4. Seed Gallery Items (if collection is empty)
  const existingGallery = await db.collection("gallery").limit(1).get();
  if (existingGallery.empty) {
    const initialGallery = [
      {
        title: "Heavy Coir Compression Press",
        description:
          "Hydraulic coir compression unit built at Mithuru Engineers.",
        imageUrl: "/images/machinery/hero-machinery.svg",
        storagePath: "",
        category: "Machinery",
        status: "Active",
        displayOrder: 1,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Grow Bag Hydraulic Press",
        description: "Coir dust grow bag manufacturing machinery.",
        imageUrl: "/images/machinery/machine-growbag.svg",
        storagePath: "",
        category: "Manufacturing",
        status: "Active",
        displayOrder: 2,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "5kg Bale Compression Press",
        description: "Vertical hydraulic press for 5kg coir dust bales.",
        imageUrl: "/images/machinery/machine-bale.svg",
        storagePath: "",
        category: "Machinery",
        status: "Active",
        displayOrder: 3,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Narammala Engineering Workshop",
        description:
          "Machining, fabrication, and hydraulic assembly workspace.",
        imageUrl: "/images/machinery/about-workshop.svg",
        storagePath: "",
        category: "Workshop",
        status: "Active",
        displayOrder: 4,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Compressed Coir Dust Output",
        description:
          "5kg bales, grow bags, coir bricks, and drilled coir cubes.",
        imageUrl: "/images/machinery/coir-products.svg",
        storagePath: "",
        category: "Coir Dust Products",
        status: "Active",
        displayOrder: 5,
        createdAt: now,
        updatedAt: now,
      },
      {
        title: "Industrial Hydraulic Pressing Unit",
        description: "Heavy H-frame hydraulic press and power pack assembly.",
        imageUrl: "/images/machinery/machine-hydraulic.svg",
        storagePath: "",
        category: "Hydraulic Works",
        status: "Active",
        displayOrder: 6,
        createdAt: now,
        updatedAt: now,
      },
    ];

    for (const item of initialGallery) {
      await db.collection("gallery").add(item);
    }
    console.log(`Seeded ${initialGallery.length} initial gallery items`);
  }

  console.log("Firestore seeding completed successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
