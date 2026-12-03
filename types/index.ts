export type ProductStatus = "Active" | "Inactive";

export type ProductCategory =
  | "Grow Bag Machines"
  | "5kg Bale Machines"
  | "Coir Dust Brick Machines"
  | "Coir Dust Cube Machines"
  | "Cube Drilling Machines"
  | "Hydraulic Pressing Machines";

export type ServiceStatus = "Active" | "Inactive";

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
    heroHeading: string;
    heroSubtitle: string;
    heroDescription: string;
    heroImage: string;
    heroPrimaryCtaText: string;
    heroSecondaryCtaText: string;
    aboutHeading: string;
    aboutDescription: string;
    aboutImage: string;
    aboutHighlights: string[];
    productsHeading: string;
    productsSubheading: string;
    servicesHeading: string;
    servicesSubheading: string;
    whyChooseHeading: string;
    whyChoosePoints: Array<{ title: string; description: string }>;
    galleryHeading: string;
    ctaHeading: string;
    ctaDescription: string;
    showProductsSection: boolean;
    showServicesSection: boolean;
    showWhyChooseSection: boolean;
    showGallerySection: boolean;
  };
  aboutPage: {
    heroTitle: string;
    heroSubtitle: string;
    introduction: string;
    description: string;
    manufacturingCapabilities: string[];
    coirIndustrySolutions: string;
    engineeringServicesOverview: string;
    mission: string;
    vision: string;
    workshopImage: string;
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
