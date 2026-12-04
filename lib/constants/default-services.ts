import type { ServiceItem } from "@/types";

const BASE_TIMESTAMP = "2026-12-03T00:00:00.000Z";

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "service-industrial-machinery-manufacturing",
    title: "Industrial Machinery Manufacturing",
    slug: "industrial-machinery-manufacturing",
    category: "Manufacturing",
    shortDescription:
      "End-to-end fabrication, machining, and assembly of heavy-duty industrial machines built for continuous factory workloads.",
    description:
      "Mithuru Engineers manufactures robust industrial machinery from structural steel fabrication through final mechanical and hydraulic assembly at our Narammala engineering workshop.",
    image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    highlights: [
      "Heavy structural steel fabrication",
      "Custom machine sizing & frame builds",
      "Workshop-tested mechanical assembly",
    ],
    status: "Active",
    displayOrder: 1,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-coir-dust-fibre-solutions",
    title: "Coir Dust & Fibre Machinery Solutions",
    slug: "coir-dust-fibre-machinery-solutions",
    category: "Coir Industry",
    shortDescription:
      "Specialized machinery solutions engineered for grow bags, 5kg bales, coir dust bricks, coir cubes, and screening lines.",
    description:
      "We manufacture purpose-built machinery tailored to Sri Lanka's coir dust and fibre processing plants, delivering practical equipment built for reliable daily output.",
    image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
    highlights: [
      "Grow bag & 5kg bale production presses",
      "Coir dust brick & cube systems",
      "Coir screening & preparation lines",
    ],
    status: "Active",
    displayOrder: 2,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-hydraulic-pressing-solutions",
    title: "Hydraulic Pressing Solutions",
    slug: "hydraulic-pressing-solutions",
    category: "Hydraulics",
    shortDescription:
      "High-pressure hydraulic pressing systems designed for uniform compression density and dependable operation.",
    description:
      "From vertical baling presses to multi-cylinder briquette and slab presses, we engineer hydraulic pressing systems matched to your factory material and compression requirements.",
    image: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    highlights: [
      "Vertical & horizontal hydraulic presses",
      "Dedicated hydraulic power pack setup",
      "Consistent compression pressure control",
    ],
    status: "Active",
    displayOrder: 3,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-industrial-machinery-repair",
    title: "Industrial Machinery Repair",
    slug: "industrial-machinery-repair",
    category: "Repair & Maintenance",
    shortDescription:
      "Responsive fault diagnosis, mechanical overhauls, and component replacement for industrial plant equipment.",
    description:
      "Keep your production equipment operating reliably with practical repair and refurbishment services from Mithuru Engineers. We inspect, repair, and restore worn industrial machinery.",
    image: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
    highlights: [
      "Mechanical troubleshooting & overhauls",
      "Structural welding & part fabrication",
      "Preventive factory maintenance",
    ],
    status: "Active",
    displayOrder: 4,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-hydraulic-engineering-works",
    title: "Hydraulic Engineering Works",
    slug: "hydraulic-engineering-works",
    category: "Hydraulics",
    shortDescription:
      "Comprehensive hydraulic cylinder servicing, seal replacement, power unit repairs, and custom hydraulic line installations.",
    description:
      "Our engineering team performs all kinds of industrial hydraulic works, including cylinder reconditioning, valve and pump servicing, pressure testing, and custom hydraulic circuit integration.",
    image: "/images/Gallery/471161144_608070201665538_5727813952400734633_n.jpg",
    highlights: [
      "Hydraulic cylinder rebuilds & seals",
      "Power pack, pump & valve servicing",
      "Custom hydraulic piping & testing",
    ],
    status: "Active",
    displayOrder: 5,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-cube-drilling-machine-manufacturing",
    title: "Cube Drilling Machine Manufacturing",
    slug: "cube-drilling-machine-manufacturing",
    category: "Coir Industry",
    shortDescription:
      "Precision drilling machines manufactured for clean, consistent planting-hole drilling in compressed coir dust cubes.",
    description:
      "Mithuru Engineers builds dedicated Cube Drilling Machines designed to integrate seamlessly into coir cube manufacturing workflows with rigid steel framing and dependable operation.",
    image: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
    highlights: [
      "Accurate hole alignment for coir cubes",
      "Heavy-duty workshop frame construction",
      "Low-maintenance drilling assembly",
    ],
    status: "Active",
    displayOrder: 6,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
];
