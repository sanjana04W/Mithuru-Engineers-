export type ProductStatus = "Active" | "Inactive";

export type ProductCategory =
  | "Grow Bag Machines"
  | "5kg Bale Machines"
  | "Coir Dust Brick Machines"
  | "Coir Dust Cube Machines"
  | "Cube Drilling Machines"
  | "Hydraulic Pressing Machines";

export type ServiceStatus = "Active" | "Inactive";

export type JourneyStatus = "Active" | "Inactive";

export type JourneyVisualType =
  | "machinery"
  | "installation"
  | "export-first"
  | "export-second"
  | "digital"
  | "anniversary";

export type GalleryCategory =
  | "Machinery"
  | "Manufacturing"
  | "Workshop"
  | "Coir Dust Products"
  | "Bricks and Cubes"
  | "Hydraulic Works"
  | "Completed Projects";

export type GalleryStatus = "Active" | "Inactive";

export type InquiryStatus =
  | "New"
  | "Contacted"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type QuotationStatus =
  | "New"
  | "Contacted"
  | "Quotation in Progress"
  | "Quotation Sent"
  | "Completed"
  | "Cancelled";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  mainImage: string;
  mainImagePath?: string;
  images: string[];
  imagePaths?: string[];
  specifications: ProductSpecification[];
  features: string[];
  status: ProductStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imagePath?: string;
  highlights: string[];
  status: ServiceStatus;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface JourneyMilestone {
  id: string;
  year: string;
  milestoneLabel: string;
  title: string;
  description: string;
  location?: string;
  image: string;
  imagePath?: string;
  visualType?: JourneyVisualType;
  status: JourneyStatus;
  displayOrder: number;
  isUpcoming: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  storagePath: string;
  category: GalleryCategory;
  status: GalleryStatus;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Inquiry {
  id: string;
  referenceId: string;
  customerName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Quotation {
  id: string;
  referenceId: string;
  customerName: string;
  phone: string;
  email: string;
  productId: string;
  productName: string;
  quantity: number;
  message: string;
  status: QuotationStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  uid: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  createdAt: string;
  updatedAt: string;
}

export interface PhoneContact {
  name: string;
  number: string;
}

export interface WebsiteSettings {
  company: {
    name: string;
    tagline: string;
    navbarTagline: string;
    logoUrl: string;
    logoStoragePath?: string;
    primaryAddress: string;
    secondaryAddress: string;
    email: string;
    facebookUrl: string;
    whatsappNumber: string;
    whatsappInternational: string;
    phones: PhoneContact[];
  };
  homepage: {
    heroBadge: string;
    heroHeading: string;
    heroSubtitle: string;
    heroDescription: string;
    heroImage: string;
    heroPrimaryCtaText: string;
    heroSecondaryCtaText: string;
    aboutBadge: string;
    aboutHeading: string;
    aboutDescription: string;
    aboutImage: string;
    aboutHighlights: string[];
    productsBadge: string;
    productsHeading: string;
    productsSubheading: string;
    servicesBadge: string;
    servicesHeading: string;
    servicesSubheading: string;
    whyChooseBadge: string;
    whyChooseHeading: string;
    whyChoosePoints: Array<{ title: string; description: string }>;
    galleryBadge: string;
    galleryHeading: string;
    ctaHeading: string;
    ctaDescription: string;
    showProductsSection: boolean;
    showServicesSection: boolean;
    showWhyChooseSection: boolean;
    showGallerySection: boolean;
  };
  aboutPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    storyBadge: string;
    storyHeading: string;
    storyContent: string;
    storyHighlights: string[];
    storyImages: string[];
    introHeading: string;
    introduction: string;
    description: string;
    valuesBadge: string;
    valuesHeading: string;
    coreValues: Array<{ number: string; title: string; description: string }>;
    historyBadge: string;
    historyHeading: string;
    historyDescription: string;
    historyTimeline: Array<{
      year: string;
      shortNode: string;
      title: string;
      description: string;
    }>;
    teamBadge: string;
    teamHeading: string;
    teamSubheading: string;
    teamMembers: Array<{
      name: string;
      role: string;
      experience: string;
      bio: string;
      imageUrl: string;
    }>;
    capabilitiesBadge: string;
    capabilitiesHeading: string;
    manufacturingCapabilities: string[];
    coirIndustrySolutions: string;
    engineeringHeading: string;
    engineeringServicesOverview: string;
    whyChooseBadge: string;
    whyChooseHeading: string;
    whyChoosePoints: string[];
    whyChooseImage: string;
    visitBadge: string;
    visitHeading: string;
    missionHeading: string;
    mission: string;
    visionHeading: string;
    vision: string;
    workshopImage: string;
    ctaHeading: string;
    ctaDescription: string;
  };
  servicesPage: {
    heroBadge: string;
    heroTitle: string;
    heroSupportingHeading: string;
    heroSubtitle: string;
    heroImage: string;
    coreBadge: string;
    coreHeading: string;
    coreSubheading: string;
    repairBadge: string;
    repairHeading: string;
    repairDescription: string;
    repairHighlights: string[];
    repairImages: string[];
    hydraulicBadge: string;
    hydraulicHeading: string;
    hydraulicDescription: string;
    hydraulicItems: string[];
    hydraulicImages: string[];
    capabilitiesBadge: string;
    capabilitiesHeading: string;
    capabilitiesSubheading: string;
    capabilities: Array<{
      title: string;
      category: ProductCategory;
      image: string;
      description: string;
    }>;
    whyChooseBadge: string;
    whyChooseHeading: string;
    whyChoosePoints: Array<{ title: string; description: string }>;
    processBadge: string;
    processHeading: string;
    processSubheading: string;
    processSteps: Array<{ step: string; title: string; description: string }>;
    inquiryHeading: string;
    inquiryDescription: string;
    ctaHeading: string;
    ctaDescription: string;
  };
  productsPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  galleryPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  contactPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  quotePage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    asideHeading: string;
    asideDescription: string;
  };
  footer: {
    description: string;
    copyrightText: string;
  };
  seo: {
    siteTitle: string;
    metaDescription: string;
    keywords: string[];
    ogImage: string;
  };
  updatedAt: string;
}

export type NotificationType = "inquiry" | "quotation";

export interface AdminNotification {
  id: string;
  type: NotificationType;
  title: string;
  senderName: string;
  preview: string;
  referenceId: string;
  relatedId: string;
  href: string;
  read: boolean;
  createdAt: string;
  readAt?: string;
}

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalServices: number;
  totalGalleryImages: number;
  totalInquiries: number;
  newInquiries: number;
  pendingInquiries: number;
  totalQuotations: number;
  newQuotations: number;
}
