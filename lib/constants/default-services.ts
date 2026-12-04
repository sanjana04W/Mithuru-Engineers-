import type { ServiceItem } from "@/types";

const BASE_TIMESTAMP = "2026-12-03T00:00:00.000Z";

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "service-grow-bag-machines",
    title: "Grow Bag Manufacturing Machines",
    slug: "grow-bag-manufacturing-machines",
    category: "Machinery Manufacturing",
    shortDescription:
      "We manufacture machinery for producing coir dust grow bags, supporting the manufacturing requirements of the coir industry.",
    description:
      "We manufacture machinery for producing coir dust grow bags, supporting the manufacturing requirements of the coir industry.",
    image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
    highlights: [
      "Engineered for coir dust grow bag compression",
      "Heavy welded steel structural frame",
      "Built for dependable factory operation",
    ],
    status: "Active",
    displayOrder: 1,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-5kg-bale-machines",
    title: "5kg Bale Manufacturing Machines",
    slug: "5kg-bale-manufacturing-machines",
    category: "Machinery Manufacturing",
    shortDescription:
      "We manufacture machinery for compressing and producing 5kg coir dust bales for coir industry applications.",
    description:
      "We manufacture machinery for compressing and producing 5kg coir dust bales for coir industry applications.",
    image: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    highlights: [
      "Designed for 5kg coir dust bale production",
      "Sturdy vertical hydraulic compression system",
      "Built for consistent baling performance",
    ],
    status: "Active",
    displayOrder: 2,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-brick-machines",
    title: "Coir Dust Brick Manufacturing Machines",
    slug: "coir-dust-brick-manufacturing-machines",
    category: "Machinery Manufacturing",
    shortDescription:
      "We manufacture specialized machinery for producing compressed coir dust bricks for different industry requirements.",
    description:
      "We manufacture specialized machinery for producing compressed coir dust bricks for different industry requirements.",
    image: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
    highlights: [
      "Precision brick mold compression assembly",
      "Reinforced structural steel construction",
      "Practical and serviceable workshop build",
    ],
    status: "Active",
    displayOrder: 3,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-cube-machines",
    title: "Coir Dust Cube Manufacturing Machines",
    slug: "coir-dust-cube-manufacturing-machines",
    category: "Machinery Manufacturing",
    shortDescription:
      "We manufacture machinery for producing compressed coir dust cubes, supporting coir dust processing and production requirements.",
    description:
      "We manufacture machinery for producing compressed coir dust cubes, supporting coir dust processing and production requirements.",
    image: "/images/machinery/4.%20Coir%20Dust%20Cube%20Manufacturing%20Machine.webp",
    highlights: [
      "Purpose-built for coir dust cube forming",
      "Accessible hydraulic layout and controls",
      "Manufactured at our Narammala workshop",
    ],
    status: "Active",
    displayOrder: 4,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-cube-drilling-machines",
    title: "Cube Drilling Machines",
    slug: "cube-drilling-machines",
    category: "Machinery Manufacturing",
    shortDescription:
      "We manufacture specialized drilling machines for coir dust cube production processes.",
    description:
      "We manufacture specialized drilling machines for coir dust cube production processes.",
    image: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
    highlights: [
      "Clean, consistent drilling for coir cubes",
      "Rigid steel frame built for workshop use",
      "Low-maintenance drilling mechanism",
    ],
    status: "Active",
    displayOrder: 5,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
  {
    id: "service-industrial-pressing-machines",
    title: "Industrial Pressing Machines",
    slug: "industrial-pressing-machines",
    category: "Hydraulic Pressing",
    shortDescription:
      "We manufacture pressing machines for industrial applications, including machinery requirements within the coir dust and fibre industry.",
    description:
      "We manufacture pressing machines for industrial applications, including machinery requirements within the coir dust and fibre industry.",
    image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    highlights: [
      "Heavy structural frame for industrial pressing",
      "Reliable hydraulic cylinder & power pack setup",
      "Built to customer machinery requirements",
    ],
    status: "Active",
    displayOrder: 6,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  },
];
