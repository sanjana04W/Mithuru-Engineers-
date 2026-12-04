import type {
  GalleryCategory,
  InquiryStatus,
  ProductCategory,
  QuotationStatus,
  WebsiteSettings,
} from "@/types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Grow Bag Machines",
  "5kg Bale Machines",
  "Coir Dust Brick Machines",
  "Coir Dust Cube Machines",
  "Cube Drilling Machines",
  "Hydraulic Pressing Machines",
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Machinery",
  "Manufacturing",
  "Workshop",
  "Coir Dust Products",
  "Bricks and Cubes",
  "Hydraulic Works",
  "Completed Projects",
];

export const INQUIRY_STATUSES: InquiryStatus[] = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
  "Cancelled",
];

export const QUOTATION_STATUSES: QuotationStatus[] = [
  "New",
  "Contacted",
  "Quotation in Progress",
  "Quotation Sent",
  "Completed",
  "Cancelled",
];

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
  company: {
    name: "Mithuru Engineers",
    tagline: "Industrial Machinery Manufacturing & Hydraulic Engineering",
    logoUrl: "/images/logo/mithuru-logo.jpg",
    primaryAddress: "Katupotha Road, Kadahapola, Narammala, Sri Lanka.",
    secondaryAddress: "Getakahata, Pahamune, Sri Lanka, 60112.",
    email: "isandaruwan1983@gmail.com",
    facebookUrl: "https://www.facebook.com/profile.php?id=100076214712923",
    whatsappNumber: "070 333 3191",
    whatsappInternational: "+94703333191",
    phones: [
      { name: "Indika", number: "076 333 3191" },
      { name: "Indika", number: "070 333 3191" },
      { name: "Chinthana", number: "071 608 9674" },
      { name: "Chinthana", number: "076 202 9674" },
    ],
  },
  homepage: {
    heroHeading: "ENGINEERING MACHINERY FOR A STRONGER INDUSTRY",
    heroSubtitle:
      "Your Trusted Partner in Coir Dust & Fibre Industry Machinery Manufacturing.",
    heroDescription:
      "Mithuru Engineers delivers reliable machinery manufacturing, hydraulic solutions, and industrial engineering services to support your business operations.",
    heroImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    heroPrimaryCtaText: "Explore Our Machinery",
    heroSecondaryCtaText: "Contact Us",
    aboutHeading: "Engineering Excellence. Reliable Solutions.",
    aboutDescription:
      "At Mithuru Engineers, we manufacture machinery designed for the coir dust and fibre industry. We also provide machinery repair and hydraulic engineering solutions to support industrial operations.",
    aboutImage: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    aboutHighlights: [
      "Custom-built machinery for coir dust and fibre processing",
      "Heavy-duty hydraulic pressing systems engineered for industrial workloads",
      "Comprehensive repair, maintenance, and hydraulic engineering services",
      "Direct technical consultation from our Narammala engineering workshop",
    ],
    productsHeading: "Our Machinery Solutions",
    productsSubheading:
      "Purpose-built industrial machines designed for Sri Lanka's coir dust and fibre manufacturing sector.",
    servicesHeading: "Our Engineering Services",
    servicesSubheading:
      "End-to-end manufacturing, hydraulic engineering, and industrial machinery maintenance.",
    whyChooseHeading: "Why Choose Us?",
    whyChoosePoints: [
      {
        title: "Industry-Focused Engineering Solutions",
        description:
          "Machinery engineered specifically for coir dust compression, grow bags, bales, bricks, and cubes.",
      },
      {
        title: "Machinery Manufacturing Capabilities",
        description:
          "In-house fabrication, machining, and assembly tailored to practical factory floor requirements.",
      },
      {
        title: "Practical Industrial Solutions",
        description:
          "Durable mechanical and hydraulic systems built for straightforward operation and long-term serviceability.",
      },
      {
        title: "Machinery Repair Support",
        description:
          "Responsive troubleshooting, component overhauls, and restoration for industrial production equipment.",
      },
      {
        title: "Hydraulic Engineering Services",
        description:
          "Complete hydraulic cylinder work, power pack servicing, pressure tuning, and custom hydraulic pressing setups.",
      },
      {
        title: "Direct Customer Communication",
        description:
          "Work directly with Indika and Chinthana from initial quotation through manufacturing and after-sales support.",
      },
    ],
    galleryHeading: "Workshop & Machinery Gallery",
    ctaHeading: "Looking for Reliable Industrial Machinery?",
    ctaDescription:
      "Contact Mithuru Engineers today to discuss your machinery requirements and find the right engineering solution for your business.",
    showProductsSection: true,
    showServicesSection: true,
    showWhyChooseSection: true,
    showGallerySection: true,
  },
  aboutPage: {
    heroTitle: "About Mithuru Engineers",
    heroSubtitle:
      "Industrial Machinery Manufacturing & Hydraulic Engineering Services in Narammala, Sri Lanka.",
    introduction:
      "Mithuru Engineers manufactures various types of industrial machines for the coir dust and fibre industry. Located at Katupotha Road, Kadahapola, Narammala, Sri Lanka, our workshop serves businesses across the coir processing sector with practical engineering solutions.",
    description:
      "The company provides machinery solutions for grow bags, 5kg bales, coir dust bricks, coir dust cubes, cube drilling, hydraulic pressing, machinery repairs, and all kinds of hydraulic engineering works.",
    manufacturingCapabilities: [
      "Grow Bag Manufacturing Machines",
      "5kg Bale Manufacturing Machines",
      "Coir Dust Brick Manufacturing Machines",
      "Coir Dust Cube Manufacturing Machines",
      "Cube Drilling Machines",
      "Custom Hydraulic Pressing Machines",
    ],
    coirIndustrySolutions:
      "We understand the demanding conditions of coir dust and fibre processing plants. Our machines are constructed with robust structural steel and dependable hydraulic components to support consistent daily production.",
    engineeringServicesOverview:
      "Beyond new machinery fabrication, Mithuru Engineers supports factories with industrial machinery repair, preventive maintenance, and comprehensive hydraulic engineering services.",
    mission:
      "To provide reliable machinery and engineering solutions that support the coir dust and fibre industry.",
    vision:
      "To be a trusted engineering and machinery manufacturing partner for businesses in the coir dust and fibre industry.",
    workshopImage: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
  },
  footer: {
    description:
      "Mithuru Engineers manufactures industrial machinery for the coir dust and fibre industry, along with hydraulic pressing solutions and machinery repair services in Sri Lanka.",
    copyrightText: "Mithuru Engineers. All rights reserved.",
  },
  seo: {
    siteTitle:
      "Mithuru Engineers | Coir Dust & Fibre Industrial Machinery Manufacturers Sri Lanka",
    metaDescription:
      "Mithuru Engineers in Narammala, Sri Lanka manufactures grow bag machines, 5kg bale machines, coir dust brick & cube presses, cube drilling machines, and provides hydraulic engineering & machinery repairs.",
    keywords: [
      "Mithuru Engineers",
      "Coir Dust Machinery Sri Lanka",
      "Coir Fibre Machinery Sri Lanka",
      "Grow Bag Manufacturing Machine",
      "5kg Bale Manufacturing Machine",
      "Coir Dust Brick Machine",
      "Coir Dust Cube Machine",
      "Cube Drilling Machine",
      "Hydraulic Pressing Machine Sri Lanka",
      "Industrial Machinery Manufacturers Sri Lanka",
      "Coir Industry Machinery",
    ],
    ogImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
  },
  updatedAt: new Date(0).toISOString(),
};
