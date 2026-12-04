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
    navbarTagline: "Coir & Industrial Machinery",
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
    heroBadge: "Sri Lankan Industrial Machinery Manufacturer",
    heroHeading: "ENGINEERING MACHINERY FOR A STRONGER INDUSTRY",
    heroSubtitle:
      "Your Trusted Partner in Coir Dust & Fibre Industry Machinery Manufacturing.",
    heroDescription:
      "Mithuru Engineers delivers reliable machinery manufacturing, hydraulic solutions, and industrial engineering services to support your business operations.",
    heroImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    heroPrimaryCtaText: "Explore Our Machinery",
    heroSecondaryCtaText: "Contact Us",
    aboutBadge: "About Mithuru Engineers",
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
    productsBadge: "Machinery Catalog",
    productsHeading: "Our Machinery Solutions",
    productsSubheading:
      "Purpose-built industrial machines designed for Sri Lanka's coir dust and fibre manufacturing sector.",
    servicesBadge: "Industrial Expertise",
    servicesHeading: "Our Engineering Services",
    servicesSubheading:
      "End-to-end manufacturing, hydraulic engineering, and industrial machinery maintenance.",
    whyChooseBadge: "Engineering Reliability",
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
    galleryBadge: "Workshop & Machines",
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
    heroBadge: "Company Profile",
    heroTitle: "About Mithuru Engineers",
    heroSubtitle:
      "Industrial Machinery Manufacturing & Hydraulic Engineering Services in Narammala, Sri Lanka.",
    introHeading: "Specialized Engineering for the Coir Dust & Fibre Sector",
    introduction:
      "Mithuru Engineers manufactures various types of industrial machines for the coir dust and fibre industry. Located at Katupotha Road, Kadahapola, Narammala, Sri Lanka, our workshop serves businesses across the coir processing sector with practical engineering solutions.",
    description:
      "The company provides machinery solutions for grow bags, 5kg bales, coir dust bricks, coir dust cubes, cube drilling, hydraulic pressing, machinery repairs, and all kinds of hydraulic engineering works.",
    capabilitiesHeading: "Manufacturing Capabilities",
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
    engineeringHeading: "Hydraulic & Repair Engineering Services",
    engineeringServicesOverview:
      "Beyond new machinery fabrication, Mithuru Engineers supports factories with industrial machinery repair, preventive maintenance, and comprehensive hydraulic engineering services.",
    missionHeading: "Our Mission",
    mission:
      "To provide reliable machinery and engineering solutions that support the coir dust and fibre industry.",
    visionHeading: "Our Vision",
    vision:
      "To be a trusted engineering and machinery manufacturing partner for businesses in the coir dust and fibre industry.",
    workshopImage: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    ctaHeading: "Discuss Your Machinery Requirements With Us",
    ctaDescription:
      "Speak directly with our engineering team for specifications, custom builds, or repairs.",
  },
  servicesPage: {
    heroBadge: "Industrial Engineering & Hydraulics",
    heroTitle: "Our Engineering Services",
    heroSubtitle:
      "Mithuru Engineers delivers reliable industrial machinery manufacturing, coir dust and fibre processing equipment, hydraulic pressing solutions, machinery repairs, and complete hydraulic engineering works in Sri Lanka.",
    heroImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    coreBadge: "What We Do",
    coreHeading: "Core Engineering Services",
    coreSubheading:
      "Practical manufacturing, hydraulic engineering, and maintenance services tailored for industrial operations.",
    capabilitiesBadge: "In-House Production",
    capabilitiesHeading: "Machinery Manufacturing Capabilities",
    capabilitiesSubheading:
      "We design, fabricate, and assemble specialized industrial machinery for every stage of coir dust compression and hydraulic pressing.",
    capabilities: [
      {
        title: "Grow Bag Manufacturing Machines",
        category: "Grow Bag Machines",
        image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
        description:
          "Hydraulic compression presses engineered for producing uniform compressed coir dust grow bag slabs.",
      },
      {
        title: "5kg Bale Manufacturing Machines",
        category: "5kg Bale Machines",
        image: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
        description:
          "Heavy-duty baling presses built for compressing coir dust into consistent 5kg export-grade bales.",
      },
      {
        title: "Coir Dust Brick Manufacturing Machines",
        category: "Coir Dust Brick Machines",
        image: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
        description:
          "Precision hydraulic briquette presses designed for forming compact, uniform coir dust bricks.",
      },
      {
        title: "Coir Dust Cube Manufacturing Machines",
        category: "Coir Dust Cube Machines",
        image: "/images/machinery/4.%20Coir%20Dust%20Cube%20Manufacturing%20Machine.webp",
        description:
          "Compression machinery tailored for forming uniform coir dust cubes for horticulture and nurseries.",
      },
      {
        title: "Cube Drilling Machines",
        category: "Cube Drilling Machines",
        image: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
        description:
          "Dedicated drilling units built for clean, consistent planting-hole drilling in compressed coir cubes.",
      },
      {
        title: "Hydraulic Pressing Machines",
        category: "Hydraulic Pressing Machines",
        image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
        description:
          "Versatile H-frame and custom hydraulic presses powered by reliable industrial hydraulic units.",
      },
    ],
    whyChooseBadge: "Engineering Trust",
    whyChooseHeading: "Why Choose Mithuru Engineers",
    whyChoosePoints: [
      {
        title: "Industry-Focused Solutions",
        description:
          "Machinery and engineering work purpose-built for Sri Lanka's coir dust and fibre manufacturing plants.",
      },
      {
        title: "Manufacturing Capabilities",
        description:
          "In-house structural steel fabrication, machining, welding, and complete hydraulic system assembly.",
      },
      {
        title: "Engineering Support",
        description:
          "Practical troubleshooting, mechanical repairs, cylinder overhauls, and hydraulic maintenance support.",
      },
      {
        title: "Direct Communication",
        description:
          "Speak directly with Indika and Chinthana from technical consultation through build and commissioning.",
      },
    ],
    processBadge: "Simple Process",
    processHeading: "How to Get Our Services",
    processSubheading:
      "Four straightforward steps from your first call or inquiry to receiving a tailored engineering solution.",
    processSteps: [
      {
        step: "01",
        title: "Contact Our Team",
        description:
          "Reach us by phone, WhatsApp, or our online contact form to share your inquiry.",
      },
      {
        step: "02",
        title: "Discuss Your Requirements",
        description:
          "Tell us about your production process, machine type, or repair and hydraulic needs.",
      },
      {
        step: "03",
        title: "Discuss the Suitable Solution",
        description:
          "Review practical machinery configurations, hydraulic layouts, or repair options with our engineers.",
      },
      {
        step: "04",
        title: "Request a Quotation",
        description:
          "Receive a clear quotation tailored to your machine specifications and factory timeline.",
      },
    ],
    ctaHeading: "Need Machinery Manufacturing or Hydraulic Repair?",
    ctaDescription:
      "Speak directly with our Narammala workshop team today to discuss your requirements or schedule a machinery consultation.",
  },
  productsPage: {
    heroBadge: "Machinery Catalog",
    heroTitle: "Our Machinery Solutions",
    heroSubtitle:
      "Browse industrial machinery designed and manufactured for Sri Lanka's coir dust and fibre processing operations.",
  },
  galleryPage: {
    heroBadge: "Visual Portfolio",
    heroTitle: "Machinery & Workshop Gallery",
    heroSubtitle:
      "Explore our manufactured machines, hydraulic systems, coir dust products, and engineering workshop work.",
  },
  contactPage: {
    heroBadge: "Get in Touch",
    heroTitle: "Contact Mithuru Engineers",
    heroSubtitle:
      "Reach our engineering team directly by phone, WhatsApp, email, or send us an inquiry online.",
  },
  quotePage: {
    heroBadge: "Quotation System",
    heroTitle: "Request a Machinery Quotation",
    heroSubtitle:
      "Receive a personalized machinery quotation directly from our manufacturing team in Narammala, Sri Lanka.",
    asideHeading: "Direct Factory Quotations",
    asideDescription:
      "All quotation requests go directly to Indika and Chinthana at Mithuru Engineers. Every request receives a unique reference number for easy follow-up.",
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
