export const BLOG_CATEGORIES = [
  "Web Development",
  "Cybersecurity",
  "Artificial Intelligence",
  "Automation",
  "Mobile Development",
  "E-commerce",
  "Technology Trends",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
  keywords: string[];
  relatedServiceSlug: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "choosing-custom-software-vs-templates-sri-lanka",
    title: "Custom Web Development vs. Templates: What Growing Sri Lankan Businesses Need",
    description:
      "How to decide between off-the-shelf website templates and custom Next.js web development for speed, SEO, and long-term scalability in Sri Lanka.",
    category: "Web Development",
    publishedAt: "2026-12-15",
    readingTime: "4 min read",
    keywords: [
      "Web Development Company Sri Lanka",
      "Custom Software Development Sri Lanka",
      "Next.js SEO Sri Lanka",
    ],
    relatedServiceSlug: "web-development",
    sections: [
      {
        heading: "Why speed and structure matter for search visibility",
        paragraphs: [
          "Many businesses start with heavy page-builder templates that ship unnecessary JavaScript and CSS on every page load. On mobile networks across Sri Lanka, bloated pages hurt both user retention and Core Web Vitals.",
          "Custom web builds using modern frameworks like Next.js deliver clean semantic HTML, fast server or static rendering, and full control over structured data, canonical URLs, and accessibility.",
        ],
      },
      {
        heading: "When custom software pays off",
        paragraphs: [
          "If your business relies on booking flows, inventory syncing, client portals, or multi-step lead capture, custom development eliminates recurring plugin conflicts and manual spreadsheet work.",
          "Starting with a focused core scope lets you launch quickly while keeping the architecture ready to expand.",
        ],
      },
    ],
  },
  {
    slug: "essential-cybersecurity-checklist-for-business-websites",
    title: "Essential Cybersecurity Checklist for Business Websites and Web Portals",
    description:
      "Practical security hardening steps—from TLS and security headers to scope-based vulnerability assessments—for companies operating online in Sri Lanka and globally.",
    category: "Cybersecurity",
    publishedAt: "2026-12-10",
    readingTime: "5 min read",
    keywords: [
      "Cybersecurity Company Sri Lanka",
      "Web Application Security",
      "Vulnerability Assessment Sri Lanka",
    ],
    relatedServiceSlug: "cybersecurity",
    sections: [
      {
        heading: "Start with infrastructure and transport hygiene",
        paragraphs: [
          "Every production website and customer portal should enforce HTTPS, configure strict security headers, and restrict administrative endpoints. Outdated dependencies and exposed staging environments remain among the most common entry points.",
          "Centralized logging and basic SIEM alerting give teams visibility before small anomalies turn into operational incidents.",
        ],
      },
      {
        heading: "Regular assessments within clear written scope",
        paragraphs: [
          "Authorized vulnerability assessments help validate authentication flows, API permissions, and input handling after major releases.",
          "Pairing engineering remediation with clear documentation ensures security improvements stick over time.",
        ],
      },
    ],
  },
  {
    slug: "practical-ai-automation-for-operations-and-support",
    title: "Practical AI Automation for Customer Support and Operations Teams",
    description:
      "Where AI chatbots, document search, and automated lead routing deliver measurable time savings without unnecessary complexity.",
    category: "Artificial Intelligence",
    publishedAt: "2026-12-04",
    readingTime: "4 min read",
    keywords: [
      "AI Automation Services Sri Lanka",
      "AI Chatbot Development",
      "Document Search AI",
    ],
    relatedServiceSlug: "ai-automation",
    sections: [
      {
        heading: "Focus on high-frequency, well-defined workflows",
        paragraphs: [
          "The highest-return AI implementations rarely start with complex autonomous agents. They start with answering repetitive customer questions accurately from verified company documents and routing qualified inquiries to the right team.",
          "Grounding responses in structured documentation keeps outputs reliable and auditable.",
        ],
      },
      {
        heading: "Connect AI directly to existing business tools",
        paragraphs: [
          "Whether it is capturing leads from a website into a CRM or generating demand forecasts from historical logistics data, AI works best when embedded into existing operational pipelines.",
        ],
      },
    ],
  },
  {
    slug: "automating-lead-capture-and-internal-workflows",
    title: "How Workflow Automation Eliminates Manual Data Entry Across Growing Teams",
    description:
      "Connecting website inquiries, WhatsApp, email, and internal dashboards to reduce response times and operational errors.",
    category: "Automation",
    publishedAt: "2026-11-26",
    readingTime: "4 min read",
    keywords: [
      "Workflow Automation Sri Lanka",
      "Lead Capture Automation",
      "Digital Solutions Company Sri Lanka",
    ],
    relatedServiceSlug: "ai-automation",
    sections: [
      {
        heading: "Replacing copy-paste routines with reliable webhooks",
        paragraphs: [
          "When inquiries arrive via email, web forms, and WhatsApp, manual tracking leads to missed follow-ups. Lightweight API integrations can log, categorize, and notify teams in seconds.",
          "Clean automation also creates reliable audit trails for management reporting.",
        ],
      },
    ],
  },
  {
    slug: "cross-platform-mobile-apps-for-logistics-and-retail",
    title: "Building Cross-Platform Mobile Apps for Logistics and Field Operations",
    description:
      "Why Flutter and unified APIs help Sri Lankan and international businesses ship reliable Android and iOS apps faster.",
    category: "Mobile Development",
    publishedAt: "2026-11-18",
    readingTime: "4 min read",
    keywords: [
      "Mobile App Development Sri Lanka",
      "Flutter Development",
      "Logistics Software Sri Lanka",
    ],
    relatedServiceSlug: "mobile-app-development",
    sections: [
      {
        heading: "One codebase, consistent field experience",
        paragraphs: [
          "Field teams and delivery drivers often use a mix of Android and iOS devices. Cross-platform frameworks like Flutter let businesses ship a single, high-performance app without maintaining two separate engineering tracks.",
          "Paired with resilient backend APIs, teams gain real-time visibility into deliveries, inventory, and status updates.",
        ],
      },
    ],
  },
  {
    slug: "mobile-first-ecommerce-architecture-for-fashion-brands",
    title: "Designing Mobile-First E-commerce Stores That Convert Social Traffic",
    description:
      "How fast product pages, clear sizing/variant UX, and reliable checkout help online stores turn Instagram and search traffic into orders.",
    category: "E-commerce",
    publishedAt: "2026-11-10",
    readingTime: "4 min read",
    keywords: [
      "E-commerce Development Sri Lanka",
      "Online Store UX",
      "UI UX Design Company Sri Lanka",
    ],
    relatedServiceSlug: "ecommerce-development",
    sections: [
      {
        heading: "Speed from tap to checkout",
        paragraphs: [
          "Most e-commerce discovery in Sri Lanka happens on mobile phones via Instagram, Facebook, and Google Search. If a product page takes too long to load or hides key details, shoppers drop off immediately.",
          "Using compressed WebP images, clean category filtering, and streamlined checkout flows directly improves conversion rates.",
        ],
      },
    ],
  },
  {
    slug: "geo-and-ai-search-readiness-for-service-businesses",
    title: "Preparing Your Business Website for AI Search, Google AI Overviews, and ChatGPT",
    description:
      "How entity clarity, Schema.org structured data, and direct answers help technology and service companies appear in AI-powered search engines.",
    category: "Technology Trends",
    publishedAt: "2026-11-02",
    readingTime: "5 min read",
    keywords: [
      "AI Search Optimization",
      "Technical SEO Sri Lanka",
      "IT Consulting Sri Lanka",
    ],
    relatedServiceSlug: "it-consulting-support",
    sections: [
      {
        heading: "Entity consistency and structured data",
        paragraphs: [
          "AI search engines synthesize answers from clear, authoritative pages rather than keyword-stuffed paragraphs. Publishing structured Schema.org metadata, explicit service definitions, and direct FAQ answers makes your business easy for both traditional crawlers and LLM search engines to understand.",
          "Consistent brand naming, verified social profiles, and fast server-rendered pages form the foundation of modern search visibility.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
