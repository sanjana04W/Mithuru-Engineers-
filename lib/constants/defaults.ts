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
    storyBadge: "OUR STORY",
    storyHeading: "Built on Experience. Driven by Engineering Excellence.",
    storyContent:
      "Mithuru Engineers was established in 2017 with a vision to provide reliable machinery manufacturing and engineering solutions for the coir dust and fibre industry.\n\nWhat started as a passion for engineering and machinery development has grown into a business focused on manufacturing specialized industrial machines and providing practical engineering solutions.\n\nWith decades of combined industry experience, our team brings engineering knowledge, technical skills, and dedication to every project.\n\nFrom coir dust processing machinery to hydraulic pressing systems and specialized manufacturing equipment, we aim to support businesses with dependable machinery solutions.",
    storyHighlights: [
      "Established in 2017",
      "Experienced engineering team",
      "Specialized coir dust and fibre machinery",
      "Industrial machinery manufacturing",
      "Hydraulic engineering and repair services",
    ],
    storyImages: [
      "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
      "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
      "/images/Gallery/471161144_608070201665538_5727813952400734633_n.jpg",
      "/images/Gallery/471171778_608070218332203_5958900066811775812_n.jpg",
    ],
    introHeading: "Who We Are",
    introduction:
      "Mithuru Engineers is an industrial machinery manufacturing company based in Sri Lanka. We specialize in manufacturing machinery for the coir dust and fibre industry, including grow bag machines, 5kg bale machines, coir dust brick machines, coir dust cube machines, cube drilling machines, and hydraulic pressing machines.",
    description:
      "Our engineering team combines practical industry experience with technical knowledge to develop machinery solutions for different production requirements. We also provide machinery repair and hydraulic engineering services.",
    valuesBadge: "OUR VALUES",
    valuesHeading: "The Values Behind Our Engineering",
    coreValues: [
      {
        number: "01",
        title: "Engineering Excellence",
        description:
          "We focus on practical engineering solutions and machinery designed to meet industrial requirements.",
      },
      {
        number: "02",
        title: "Experience & Knowledge",
        description:
          "Our experienced team brings valuable industry knowledge and technical expertise to machinery manufacturing.",
      },
      {
        number: "03",
        title: "Quality & Reliability",
        description:
          "We aim to deliver dependable machinery and engineering solutions with attention to manufacturing and functionality.",
      },
      {
        number: "04",
        title: "Customer Commitment",
        description:
          "We value our customers and aim to understand their machinery requirements and provide suitable solutions.",
      },
    ],
    historyBadge: "Our Journey",
    historyHeading: "How We Grew",
    historyDescription:
      "Every milestone represents our dedication, engineering experience, and passion for building machinery solutions for the coir dust and fibre industry. From our first machine in 2017 to international exports and our digital presence, our journey continues to grow.",
    historyTimeline: [
      {
        year: "2017 – The Beginning",
        shortNode: "2017",
        title: "2017 – The Beginning",
        description:
          "Mithuru Engineers was established with a vision to manufacture machinery and provide engineering solutions for the coir dust and fibre industry.",
      },
      {
        year: "Today – Growing Through Experience",
        shortNode: "Today",
        title: "Today – Growing Through Experience",
        description:
          "With an experienced engineering team and a range of machinery manufacturing capabilities, Mithuru Engineers continues to serve industrial machinery requirements.",
      },
    ],
    teamBadge: "THE PEOPLE BEHIND THE ENGINEERING",
    teamHeading: "Meet Our Experienced Engineering Team",
    teamSubheading:
      "Behind every engineering solution is a team of experienced professionals. Meet the people who bring technical knowledge, practical experience, and dedication to Mithuru Engineers.",
    teamMembers: [
      {
        name: "Chinthana",
        role: "Founder & Owner",
        experience: "30 Years of Experience",
        bio: "Oversees operations involving hydrochloric acid and contributes to the company's operational management.",
        imageUrl: "/images/team/Chinthana.jpeg",
      },
      {
        name: "Indika",
        role: "Founder & Owner",
        experience: "25 Years of Experience",
        bio: "Supervises the design of machine frameworks and oversees the structural aspects of machinery development.",
        imageUrl: "/images/team/Indika.jpeg",
      },
      {
        name: "Thushara",
        role: "Lead Electrical Circuits",
        experience: "15 Years of Experience",
        bio: "Handles all tasks related to machine electrical circuits and electrical systems.",
        imageUrl: "/images/team/Thushara.jpeg",
      },
    ],
    capabilitiesBadge: "OUR ENGINEERING CAPABILITIES",
    capabilitiesHeading: "Engineering Solutions for the Coir Industry",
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
    whyChooseBadge: "WHY CHOOSE MITHURU ENGINEERS?",
    whyChooseHeading: "Experience That Makes a Difference",
    whyChoosePoints: [
      "Established engineering business since 2017.",
      "Team with decades of combined experience.",
      "Specialized coir dust and fibre machinery.",
      "Machinery manufacturing capabilities.",
      "Hydraulic works and machinery repair.",
      "Direct communication with the engineering team.",
    ],
    whyChooseImage:
      "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
    visitBadge: "GET IN TOUCH",
    visitHeading: "Let's Build Better Engineering Solutions Together",
    missionHeading: "Our Mission",
    mission:
      "To provide reliable machinery and engineering solutions that support the coir dust and fibre industry.",
    visionHeading: "Our Vision",
    vision:
      "To be a trusted engineering and machinery manufacturing partner for businesses in the coir dust and fibre industry.",
    workshopImage:
      "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    ctaHeading: "Looking for Reliable Engineering Solutions?",
    ctaDescription:
      "Discover our machinery and engineering services. Contact Mithuru Engineers today to discuss your industrial machinery requirements.",
  },
  servicesPage: {
    heroBadge: "WHAT WE DO",
    heroTitle: "Complete Engineering & Machinery Solutions",
    heroSupportingHeading:
      "Your Trusted Partner in Coir Dust & Fibre Industry Machinery Manufacturing.",
    heroSubtitle:
      "Mithuru Engineers manufactures all kinds of machines for the coir dust and fibre industry. We specialize in manufacturing machinery for grow bags, 5kg bales, bricks, coir dust cubes, drilling machines, and pressing machines. We also provide machinery repair and all kinds of hydraulic works.",
    heroImage: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    coreBadge: "WHAT WE OFFER",
    coreHeading: "Our Engineering Services",
    coreSubheading:
      "From specialized machinery manufacturing to industrial repairs and hydraulic engineering, Mithuru Engineers provides solutions for the coir dust and fibre industry.",
    repairBadge: "REPAIR & MAINTENANCE",
    repairHeading: "Industrial Machinery Repair",
    repairDescription:
      "Mithuru Engineers provides machinery repair services to support industrial equipment and machinery requirements. We help customers address machinery-related issues and restore equipment functionality.",
    repairHighlights: [
      "Industrial machinery repair",
      "Machinery troubleshooting",
      "Mechanical repair work",
      "Machinery maintenance support",
    ],
    repairImages: [
      "/images/Gallery/471161144_608070201665538_5727813952400734633_n.jpg",
      "/images/Gallery/471171778_608070218332203_5958900066811775812_n.jpg",
    ],
    hydraulicBadge: "HYDRAULIC SOLUTIONS",
    hydraulicHeading: "All Kinds of Hydraulic Works",
    hydraulicDescription:
      "Mithuru Engineers undertakes all kinds of hydraulic works for industrial machinery and equipment. We provide hydraulic engineering support based on customer requirements.",
    hydraulicItems: [
      "Hydraulic machinery works",
      "Hydraulic pressing systems",
      "Hydraulic equipment repair",
      "Hydraulic-related engineering work",
    ],
    hydraulicImages: [
      "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
      "/images/Gallery/471230255_608070198332205_2279209246374524941_n.jpg",
    ],
    capabilitiesBadge: "OUR MACHINERY MANUFACTURING CAPABILITIES",
    capabilitiesHeading: "Machinery Designed for the Coir Dust & Fibre Industry",
    capabilitiesSubheading:
      "We manufacture various types of machinery to support the production requirements of the coir dust and fibre industry.",
    capabilities: [
      {
        title: "Grow Bag Manufacturing Machines",
        category: "Grow Bag Machines",
        image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
        description:
          "Machinery engineered for producing compressed coir dust grow bags.",
      },
      {
        title: "5kg Bale Manufacturing Machines",
        category: "5kg Bale Machines",
        image: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
        description:
          "Hydraulic baling presses built for compressing 5kg coir dust bales.",
      },
      {
        title: "Coir Dust Brick Manufacturing Machines",
        category: "Coir Dust Brick Machines",
        image: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
        description:
          "Specialized machinery for producing compressed coir dust bricks.",
      },
      {
        title: "Coir Dust Cube Manufacturing Machines",
        category: "Coir Dust Cube Machines",
        image: "/images/machinery/4.%20Coir%20Dust%20Cube%20Manufacturing%20Machine.webp",
        description:
          "Compression machinery built for uniform coir dust cube production.",
      },
      {
        title: "Cube Drilling Machines",
        category: "Cube Drilling Machines",
        image: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
        description:
          "Dedicated drilling equipment for coir dust cube production workflows.",
      },
      {
        title: "Industrial Pressing Machines",
        category: "Hydraulic Pressing Machines",
        image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
        description:
          "Pressing machines built for industrial and coir fibre workloads.",
      },
    ],
    whyChooseBadge: "WHY CHOOSE MITHURU ENGINEERS?",
    whyChooseHeading: "Engineering Experience You Can Trust",
    whyChoosePoints: [
      {
        title: "Machinery Manufacturing",
        description:
          "We manufacture different types of machinery for coir dust and fibre industry requirements.",
      },
      {
        title: "Industry-Focused Solutions",
        description:
          "Our machinery range supports different coir dust production processes.",
      },
      {
        title: "Machinery Repair",
        description:
          "We provide machinery repair services to help customers maintain their industrial equipment.",
      },
      {
        title: "Hydraulic Works",
        description:
          "We undertake hydraulic engineering works for different industrial machinery requirements.",
      },
    ],
    processBadge: "OUR SERVICE PROCESS",
    processHeading: "How We Work With You",
    processSubheading:
      "A clear, direct process from initial inquiry through machinery manufacturing and ongoing engineering support.",
    processSteps: [
      {
        step: "01",
        title: "Discuss Your Requirements",
        description:
          "Contact our team and explain your machinery or engineering requirements.",
      },
      {
        step: "02",
        title: "Understand the Requirements",
        description:
          "Discuss the relevant machinery, repair, or hydraulic work needed.",
      },
      {
        step: "03",
        title: "Manufacturing or Engineering Work",
        description:
          "Proceed with the agreed machinery manufacturing or engineering service.",
      },
      {
        step: "04",
        title: "Customer Support",
        description:
          "Contact our team regarding your machinery and service requirements.",
      },
    ],
    inquiryHeading: "Need a Machinery or Engineering Solution?",
    inquiryDescription:
      "Tell us about your machinery requirements. Our team is ready to discuss manufacturing, repair, and hydraulic engineering services.",
    ctaHeading: "Let's Build Better Engineering Solutions Together",
    ctaDescription:
      "Contact Mithuru Engineers for coir dust and fibre industry machinery manufacturing, machinery repair, and hydraulic engineering services.",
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
