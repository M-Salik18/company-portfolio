export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://xyron.lk"
).replace(/\/+$/, "");

export const BRAND = {
  name: "Xyron",
  alternateNames: ["Xyron Tech", "Xyron Sri Lanka", "xyron.lk"],
  tagline: "Digital Solutions for Businesses",
  description:
    "Xyron is a digital solutions company in Sri Lanka delivering web development, custom software, mobile apps, AI automation, and cybersecurity for local and international businesses.",
  email: "xyron.comp@gmail.com",
  whatsapp: "94781942757",
  whatsappMessage: "Hi Xyron, I would like to discuss a project.",
  location: "Sri Lanka",
  areaServed: ["Sri Lanka", "Worldwide"],
} as const;

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/xyron.lk",
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61595296946241",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/xyron-lk/",
  },
] as const;

export const WHATSAPP_URL = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
  BRAND.whatsappMessage
)}`;

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  href: string;
  orientation: "landscape" | "portrait" | "square";
}

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "routex",
    title: "RouteX",
    category: "Logistics Management System",
    summary:
      "Logistics management with route optimisation, delivery tracking and forecasting.",
    tags: ["Express.js", "Flutter", "Python", "XGBoost", "Cloudflare"],
    image: "/Images/RouteX/login.webp",
    imageWidth: 1280,
    imageHeight: 656,
    imageAlt: "RouteX logistics management platform login interface",
    href: "/projects/routex",
    orientation: "landscape",
  },
  {
    number: "02",
    slug: "clothing",
    title: "Moda",
    category: "Clothing Brand & Online Store",
    summary: "Clothing brand and online store.",
    tags: ["Next.js", "E-Commerce", "UI/UX Design", "Tailwind CSS"],
    image: "/Images/Clothing/clothing.webp",
    imageWidth: 880,
    imageHeight: 1320,
    imageAlt: "Moda clothing brand and e-commerce storefront screenshot",
    href: "/projects/clothing",
    orientation: "portrait",
  },
  {
    number: "03",
    slug: "restaurant",
    title: "DineFlow",
    category: "Restaurant Management System",
    summary: "Restaurant ordering, reservations and kitchen workflow.",
    tags: ["React", "WebSocket", "Table Booking", "Kitchen Display"],
    image: "/Images/Restuarant/restuarant.webp",
    imageWidth: 1000,
    imageHeight: 1000,
    imageAlt: "DineFlow restaurant ordering and reservation platform screenshot",
    href: "/projects/restaurant",
    orientation: "square",
  },
];

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "web-development",
    title: "Web development",
    description:
      "Business sites, online stores, portals and multilingual web builds.",
  },
  {
    number: "02",
    slug: "mobile-app-development",
    title: "Software and apps",
    description:
      "Custom business software, SaaS platforms, mobile apps and PWAs.",
  },
  {
    number: "03",
    slug: "ai-automation",
    title: "AI and automation",
    description:
      "Chatbots, document search, lead capture and workflow automation.",
  },
  {
    number: "04",
    slug: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Vulnerability assessments, hardening and SIEM deployment within written scope.",
  },
  {
    number: "05",
    slug: "cloud-devops",
    title: "Cloud and DevOps",
    description:
      "VPS setup, CI/CD pipelines, Docker, backups and uptime monitoring.",
  },
  {
    number: "06",
    slug: "it-consulting-support",
    title: "IT support",
    description:
      "Remote support, Microsoft 365, Google Workspace and small-office networks.",
  },
  {
    number: "07",
    slug: "ui-ux-design",
    title: "UI/UX and branding",
    description:
      "Brand identity, wireframes, interactive prototypes and design systems.",
  },
  {
    number: "08",
    slug: "ecommerce-development",
    title: "Data, IoT and integrations",
    description:
      "E-commerce platforms, dashboards, APIs, sensors and connected system integrations.",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your business, workflows and goals.",
  },
  {
    number: "02",
    title: "Plan and design",
    description: "Define scope, architecture and interface experience.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build, test and refine the complete system.",
  },
  {
    number: "04",
    title: "Launch and support",
    description: "Deploy smoothly and provide ongoing care.",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Industries", href: "/#industries" },
  { label: "Projects", href: "/#projects" },
  { label: "Network", href: "/#network" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SEQUENCE_CONFIG = {
  totalFrames: 192,
  desktopDir: "/images/sequence/desktop",
  mobileDir: "/images/sequence/mobile",
  desktopStart: "/images/cinamatic_transition_1.webp",
  mobileStart: "/images/cinamatic_transition_1-mobile.webp",
  desktopPeak: "/images/cinamatic_transition_2.webp",
  mobilePeak: "/images/cinamatic_transition_2-mobile.webp",
} as const;

export function getSequenceFrameUrl(index: number, isMobile: boolean): string {
  const clamped = Math.max(
    1,
    Math.min(SEQUENCE_CONFIG.totalFrames, Math.round(index))
  );
  const padded = String(clamped).padStart(3, "0");
  const dir = isMobile
    ? SEQUENCE_CONFIG.mobileDir
    : SEQUENCE_CONFIG.desktopDir;
  return `${dir}/frame-${padded}.webp`;
}

export const GLOBE_CONFIG = {
  totalFrames: 96,
  dir: "/Images/globe",
  firstFrame: "/Images/globe/ezgif-frame-001.jpg",
} as const;

export function getGlobeFrameUrl(index: number): string {
  const clamped = Math.max(
    1,
    Math.min(GLOBE_CONFIG.totalFrames, Math.round(index))
  );
  const padded = String(clamped).padStart(3, "0");
  return `${GLOBE_CONFIG.dir}/ezgif-frame-${padded}.jpg`;
}
