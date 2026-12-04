import { z } from "zod";
import {
  GALLERY_CATEGORIES,
  INQUIRY_STATUSES,
  QUOTATION_STATUSES,
} from "@/lib/constants/defaults";

const productCategoryEnum = z.enum([
  "Grow Bag Machines",
  "5kg Bale Machines",
  "Coir Dust Brick Machines",
  "Coir Dust Cube Machines",
  "Cube Drilling Machines",
  "Hydraulic Pressing Machines",
]);

export const productSchema = z.object({
  name: z.string().trim().min(2, "Product name must be at least 2 characters").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  category: productCategoryEnum,
  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters")
    .max(320),
  description: z.string().trim().min(20, "Full description must be at least 20 characters").max(5000),
  mainImage: z.string().trim().min(1, "Main product image is required"),
  mainImagePath: z.string().trim().optional(),
  images: z.array(z.string().trim().min(1)).default([]),
  imagePaths: z.array(z.string().trim()).optional(),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1, "Label required").max(80),
        value: z.string().trim().min(1, "Value required").max(160),
      })
    )
    .default([]),
  features: z.array(z.string().trim().min(1).max(200)).default([]),
  status: z.enum(["Active", "Inactive"]).default("Active"),
  featured: z.boolean().default(false),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  category: z.string().trim().min(2, "Category is required").max(80),
  shortDescription: z.string().trim().min(10).max(320),
  description: z.string().trim().min(20).max(4000),
  image: z.string().trim().min(1, "Service image is required"),
  imagePath: z.string().trim().optional(),
  highlights: z.array(z.string().trim().min(1).max(200)).default([]),
  status: z.enum(["Active", "Inactive"]).default("Active"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  description: z.string().trim().max(500).default(""),
  imageUrl: z.string().trim().min(1, "Image URL is required"),
  storagePath: z.string().trim().default(""),
  category: z.enum(GALLERY_CATEGORIES as [string, ...string[]]),
  status: z.enum(["Active", "Inactive"]).default("Active"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const journeySchema = z.object({
  year: z.string().trim().min(2, "Year is required").max(40),
  milestoneLabel: z.string().trim().max(120).optional().default(""),
  title: z.string().trim().min(2, "Title is required").max(160),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(3000),
  location: z.string().trim().max(120).optional().default(""),
  image: z.string().trim().default(""),
  imagePath: z.string().trim().optional().default(""),
  visualType: z
    .enum([
      "machinery",
      "installation",
      "export-first",
      "export-second",
      "digital",
      "anniversary",
    ])
    .optional()
    .default("machinery"),
  status: z.enum(["Active", "Inactive"]).default("Active"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isUpcoming: z.boolean().default(false),
});

export const publicInquirySchema = z.object({
  customerName: z.string().trim().min(2, "Full name is required").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Valid phone number is required")
    .max(25)
    .regex(/^[+\d\s()-]+$/, "Invalid phone number format"),
  email: z.string().trim().email("Valid email address is required").max(150),
  subject: z.string().trim().min(3, "Subject is required").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(3000),
});

export const adminInquiryUpdateSchema = z.object({
  status: z.enum(INQUIRY_STATUSES as [string, ...string[]]).optional(),
  adminNotes: z.string().trim().max(3000).optional(),
});

export const publicQuotationSchema = z.object({
  customerName: z.string().trim().min(2, "Customer name is required").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Valid phone number is required")
    .max(25)
    .regex(/^[+\d\s()-]+$/, "Invalid phone number format"),
  email: z.string().trim().email("Valid email address is required").max(150),
  productId: z.string().trim().min(1, "Please select a product / machine"),
  productName: z.string().trim().min(1, "Product name is required").max(160),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Minimum quantity is 1")
    .max(1000, "Maximum quantity is 1000"),
  message: z.string().trim().max(3000),
});

export const adminQuotationUpdateSchema = z.object({
  status: z.enum(QUOTATION_STATUSES as [string, ...string[]]).optional(),
  adminNotes: z.string().trim().max(3000).optional(),
});

export const websiteSettingsSchema = z.object({
  company: z.object({
    name: z.string().trim().min(2).max(120),
    tagline: z.string().trim().min(2).max(200),
    navbarTagline: z.string().trim().min(2).max(120),
    logoUrl: z.string().trim().default(""),
    logoStoragePath: z.string().trim().optional(),
    primaryAddress: z.string().trim().min(5).max(300),
    secondaryAddress: z.string().trim().max(300).default(""),
    email: z.string().trim().email().max(150),
    facebookUrl: z.union([z.literal(""), z.string().trim().url().max(300)]),
    whatsappNumber: z.string().trim().min(7).max(30),
    whatsappInternational: z.string().trim().min(8).max(30),
    phones: z
      .array(
        z.object({
          name: z.string().trim().min(1).max(60),
          number: z.string().trim().min(7).max(30),
        })
      )
      .min(1),
  }),
  homepage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroHeading: z.string().trim().min(4).max(180),
    heroSubtitle: z.string().trim().min(4).max(240),
    heroDescription: z.string().trim().min(10).max(600),
    heroImage: z.string().trim().default(""),
    heroPrimaryCtaText: z.string().trim().min(2).max(60),
    heroSecondaryCtaText: z.string().trim().min(2).max(60),
    aboutBadge: z.string().trim().min(2).max(120),
    aboutHeading: z.string().trim().min(4).max(160),
    aboutDescription: z.string().trim().min(10).max(1000),
    aboutImage: z.string().trim().default(""),
    aboutHighlights: z.array(z.string().trim().min(2).max(240)),
    productsBadge: z.string().trim().min(2).max(120),
    productsHeading: z.string().trim().min(2).max(120),
    productsSubheading: z.string().trim().min(4).max(300),
    servicesBadge: z.string().trim().min(2).max(120),
    servicesHeading: z.string().trim().min(2).max(120),
    servicesSubheading: z.string().trim().min(4).max(300),
    whyChooseBadge: z.string().trim().min(2).max(120),
    whyChooseHeading: z.string().trim().min(2).max(120),
    whyChoosePoints: z.array(
      z.object({
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().min(5).max(400),
      })
    ),
    galleryBadge: z.string().trim().min(2).max(120),
    galleryHeading: z.string().trim().min(2).max(120),
    ctaHeading: z.string().trim().min(2).max(160),
    ctaDescription: z.string().trim().min(5).max(500),
    showProductsSection: z.boolean(),
    showServicesSection: z.boolean(),
    showWhyChooseSection: z.boolean(),
    showGallerySection: z.boolean(),
  }),
  aboutPage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSubtitle: z.string().trim().min(4).max(300),
    storyBadge: z.string().trim().min(2).max(120),
    storyHeading: z.string().trim().min(2).max(180),
    storyContent: z.string().trim().min(10).max(4000),
    storyHighlights: z.array(z.string().trim().min(2).max(200)),
    storyImages: z.array(z.string().trim().min(1)),
    introHeading: z.string().trim().min(2).max(180),
    introduction: z.string().trim().min(10).max(2000),
    description: z.string().trim().min(10).max(2000),
    valuesBadge: z.string().trim().min(2).max(120),
    valuesHeading: z.string().trim().min(2).max(180),
    coreValues: z.array(
      z.object({
        number: z.string().trim().min(1).max(20),
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().min(5).max(400),
      })
    ),
    historyBadge: z.string().trim().min(2).max(120),
    historyHeading: z.string().trim().min(2).max(180),
    historyDescription: z.string().trim().max(800).optional().default(""),
    historyTimeline: z.array(
      z.object({
        year: z.string().trim().min(2).max(120),
        shortNode: z.string().trim().min(1).max(20),
        title: z.string().trim().min(2).max(140),
        description: z.string().trim().min(5).max(600),
      })
    ),
    teamBadge: z.string().trim().min(2).max(120),
    teamHeading: z.string().trim().min(2).max(180),
    teamSubheading: z.string().trim().min(5).max(500),
    teamMembers: z.array(
      z.object({
        name: z.string().trim().min(1).max(120),
        role: z.string().trim().min(2).max(120),
        experience: z.string().trim().min(2).max(120),
        bio: z.string().trim().min(5).max(600),
        imageUrl: z.string().trim().default(""),
      })
    ),
    capabilitiesBadge: z.string().trim().min(2).max(120),
    capabilitiesHeading: z.string().trim().min(2).max(180),
    manufacturingCapabilities: z.array(z.string().trim().min(2).max(200)),
    coirIndustrySolutions: z.string().trim().min(10).max(2000),
    engineeringHeading: z.string().trim().min(2).max(160),
    engineeringServicesOverview: z.string().trim().min(10).max(2000),
    whyChooseBadge: z.string().trim().min(2).max(120),
    whyChooseHeading: z.string().trim().min(2).max(180),
    whyChoosePoints: z.array(z.string().trim().min(2).max(240)),
    whyChooseImage: z.string().trim().default(""),
    visitBadge: z.string().trim().min(2).max(120),
    visitHeading: z.string().trim().min(2).max(180),
    missionHeading: z.string().trim().min(2).max(120),
    mission: z.string().trim().min(10).max(600),
    visionHeading: z.string().trim().min(2).max(120),
    vision: z.string().trim().min(10).max(600),
    workshopImage: z.string().trim().default(""),
    ctaHeading: z.string().trim().min(2).max(160),
    ctaDescription: z.string().trim().min(5).max(500),
  }),
  servicesPage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSupportingHeading: z.string().trim().min(2).max(240),
    heroSubtitle: z.string().trim().min(4).max(600),
    heroImage: z.string().trim().default(""),
    coreBadge: z.string().trim().min(2).max(120),
    coreHeading: z.string().trim().min(2).max(160),
    coreSubheading: z.string().trim().min(4).max(400),
    repairBadge: z.string().trim().min(2).max(120),
    repairHeading: z.string().trim().min(2).max(160),
    repairDescription: z.string().trim().min(5).max(800),
    repairHighlights: z.array(z.string().trim().min(2).max(200)),
    repairImages: z.array(z.string().trim().min(1)),
    hydraulicBadge: z.string().trim().min(2).max(120),
    hydraulicHeading: z.string().trim().min(2).max(160),
    hydraulicDescription: z.string().trim().min(5).max(800),
    hydraulicItems: z.array(z.string().trim().min(2).max(200)),
    hydraulicImages: z.array(z.string().trim().min(1)),
    capabilitiesBadge: z.string().trim().min(2).max(120),
    capabilitiesHeading: z.string().trim().min(2).max(160),
    capabilitiesSubheading: z.string().trim().min(4).max(400),
    capabilities: z.array(
      z.object({
        title: z.string().trim().min(2).max(140),
        category: productCategoryEnum,
        image: z.string().trim().min(1),
        description: z.string().trim().min(5).max(400),
      })
    ),
    whyChooseBadge: z.string().trim().min(2).max(120),
    whyChooseHeading: z.string().trim().min(2).max(160),
    whyChoosePoints: z.array(
      z.object({
        title: z.string().trim().min(2).max(140),
        description: z.string().trim().min(5).max(400),
      })
    ),
    processBadge: z.string().trim().min(2).max(120),
    processHeading: z.string().trim().min(2).max(160),
    processSubheading: z.string().trim().min(4).max(400),
    processSteps: z.array(
      z.object({
        step: z.string().trim().min(1).max(20),
        title: z.string().trim().min(2).max(140),
        description: z.string().trim().min(5).max(400),
      })
    ),
    inquiryHeading: z.string().trim().min(2).max(160),
    inquiryDescription: z.string().trim().min(5).max(500),
    ctaHeading: z.string().trim().min(2).max(160),
    ctaDescription: z.string().trim().min(5).max(500),
  }),
  productsPage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSubtitle: z.string().trim().min(4).max(400),
  }),
  galleryPage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSubtitle: z.string().trim().min(4).max(400),
  }),
  contactPage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSubtitle: z.string().trim().min(4).max(400),
  }),
  quotePage: z.object({
    heroBadge: z.string().trim().min(2).max(120),
    heroTitle: z.string().trim().min(2).max(120),
    heroSubtitle: z.string().trim().min(4).max(400),
    asideHeading: z.string().trim().min(2).max(140),
    asideDescription: z.string().trim().min(5).max(600),
  }),
  footer: z.object({
    description: z.string().trim().min(10).max(500),
    copyrightText: z.string().trim().min(4).max(200),
  }),
  seo: z.object({
    siteTitle: z.string().trim().min(4).max(160),
    metaDescription: z.string().trim().min(10).max(320),
    keywords: z.array(z.string().trim().min(2).max(80)),
    ogImage: z.string().trim().default(""),
  }),
});

export const adminProfileUpdateSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
});
