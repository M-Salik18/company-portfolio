import type { FaqItem } from "./seo";

export interface ServiceDetail {
  slug: string;
  number: string;
  name: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroHeadline: string;
  heroSummary: string;
  overview: string;
  deliverables: { title: string; detail: string }[];
  techStack: string[];
  idealFor: string[];
  relatedProjectSlug?: string;
  faqs: FaqItem[];
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "web-development",
    number: "01",
    name: "Web Development",
    shortTitle: "Web development",
    seoTitle: "Web Development Company Sri Lanka — Custom Websites & Web Apps",
    seoDescription:
      "Xyron Tech is a web development company in Sri Lanka building fast, SEO-ready websites, SaaS portals, and custom web applications for local and global businesses.",
    keywords: [
      "Web Development Company Sri Lanka",
      "Custom Web Development Sri Lanka",
      "Next.js Development Sri Lanka",
      "Xyron Tech Web Development",
    ],
    heroHeadline: "High-speed websites and web platforms built for conversion and search.",
    heroSummary:
      "We design and engineer custom business websites, client portals, and multilingual web applications using modern full-stack architectures.",
    overview:
      "Modern businesses need more than static templates. Xyron Tech builds server-rendered and statically optimized web platforms with clean semantic HTML, fast Core Web Vitals, strong security defaults, and maintainable codebases.",
    deliverables: [
      {
        title: "Custom Business Websites",
        detail: "Responsive, accessible, brand-aligned websites engineered for fast page loads and technical SEO.",
      },
      {
        title: "Web Portals & Dashboards",
        detail: "Role-based portals for logistics, operations, bookings, and internal company workflows.",
      },
      {
        title: "Multilingual & International Builds",
        detail: "Clean URL routing, localized metadata, and global edge delivery for Sri Lankan and international audiences.",
      },
      {
        title: "API & Database Integration",
        detail: "Reliable backend APIs, authentication, and third-party CRM or payment integrations.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Cloudflare"],
    idealFor: [
      "Growing businesses in Sri Lanka modernizing their digital presence",
      "International startups launching fast, scalable web products",
      "Operations teams replacing spreadsheets with unified web portals",
    ],
    relatedProjectSlug: "routex",
    faqs: [
      {
        question: "What technologies does Xyron Tech use for web development?",
        answer:
          "We primarily build with Next.js, React, TypeScript, Tailwind CSS, Node.js, and modern relational or edge databases tailored to each project's performance and security requirements.",
      },
      {
        question: "Are Xyron Tech websites optimized for Google SEO and Core Web Vitals?",
        answer:
          "Yes. Every web build includes semantic HTML structure, clean canonical metadata, Schema.org structured data, responsive images, and fast server/static rendering.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    number: "02",
    name: "Mobile App & Custom Software Development",
    shortTitle: "Software and apps",
    seoTitle: "Mobile App & Custom Software Development Sri Lanka",
    seoDescription:
      "Custom mobile app development and SaaS software engineering in Sri Lanka by Xyron Tech. Cross-platform Flutter apps, PWAs, and scalable business systems.",
    keywords: [
      "Mobile App Development Sri Lanka",
      "Custom Software Development Sri Lanka",
      "Software Development Company Sri Lanka",
      "Flutter App Development Sri Lanka",
    ],
    heroHeadline: "Custom mobile apps and business software engineered for daily operations.",
    heroSummary:
      "From cross-platform Flutter mobile apps to tailored SaaS platforms, we build reliable software that fits your exact operational workflows.",
    overview:
      "Off-the-shelf software forces teams into rigid workarounds. Xyron Tech develops custom web and mobile applications that connect field teams, customers, and management in real time.",
    deliverables: [
      {
        title: "Cross-Platform Mobile Apps",
        detail: "iOS and Android applications built with Flutter for smooth performance and unified maintenance.",
      },
      {
        title: "Custom Business Software & SaaS",
        detail: "End-to-end platforms for inventory, logistics, reservations, billing, and team management.",
      },
      {
        title: "Progressive Web Apps (PWAs)",
        detail: "Installable, offline-capable web applications that work reliably across mobile and desktop.",
      },
      {
        title: "Backend & Real-Time Sync",
        detail: "Secure REST/WebSocket APIs, push notifications, and real-time status tracking.",
      },
    ],
    techStack: ["Flutter", "React Native", "TypeScript", "Express.js", "Python", "PostgreSQL", "WebSockets"],
    idealFor: [
      "Logistics, delivery, and field-service companies needing mobile tracking",
      "Hospitality and retail businesses automating orders and reservations",
      "Founders building custom SaaS products for Sri Lanka or global markets",
    ],
    relatedProjectSlug: "routex",
    faqs: [
      {
        question: "Does Xyron Tech build both Android and iOS mobile apps?",
        answer:
          "Yes. We build cross-platform mobile apps using Flutter and React-based architectures so your application runs smoothly on both Android and iOS from a unified codebase.",
      },
      {
        question: "Can you integrate custom software with our existing tools?",
        answer:
          "Yes. We design clean APIs and connectors to integrate with existing ERPs, payment gateways, accounting tools, and cloud services.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    number: "03",
    name: "E-commerce Development & Integrations",
    shortTitle: "E-commerce & integrations",
    seoTitle: "E-commerce Development Sri Lanka — Online Stores & Integrations",
    seoDescription:
      "E-commerce website and online store development in Sri Lanka by Xyron Tech. Custom storefronts, payment gateways, inventory sync, and conversion-focused UX.",
    keywords: [
      "E-commerce Development Sri Lanka",
      "Online Store Development Sri Lanka",
      "Custom E-commerce Website Sri Lanka",
      "Digital Solutions Company Sri Lanka",
    ],
    heroHeadline: "Conversion-focused online stores and connected commerce systems.",
    heroSummary:
      "We build fast, mobile-first e-commerce storefronts with clean product discovery, streamlined checkout, and connected inventory and analytics.",
    overview:
      "E-commerce shoppers on mobile expect instant page loads and frictionless checkout. Xyron Tech crafts custom online stores and data integrations that elevate brand presentation and simplify order management.",
    deliverables: [
      {
        title: "Custom E-commerce Storefronts",
        detail: "Tailored product catalogs, variant filtering, and responsive mobile-first shopping experiences.",
      },
      {
        title: "Checkout & Payment Integration",
        detail: "Secure payment gateway integration supporting Sri Lankan and international payment flows.",
      },
      {
        title: "Inventory, Order & Data Sync",
        detail: "Automated stock updates, order notifications, and analytics dashboards.",
      },
      {
        title: "Product SEO & Schema",
        detail: "Clean URLs, fast image delivery, and structured metadata to help products rank in search.",
      },
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Stripe / Local Gateways", "REST APIs"],
    idealFor: [
      "Fashion, apparel, and lifestyle brands selling online in Sri Lanka and abroad",
      "Retailers transitioning from social-only selling to a dedicated online store",
      "Businesses needing custom order, delivery, or IoT/POS integrations",
    ],
    relatedProjectSlug: "clothing",
    faqs: [
      {
        question: "Can Xyron Tech integrate Sri Lankan and international payment gateways?",
        answer:
          "Yes. We integrate local Sri Lankan payment gateways as well as international providers depending on your target market and currency requirements.",
      },
      {
        question: "Do you build custom e-commerce sites rather than generic templates?",
        answer:
          "Yes. We design and engineer custom storefronts tailored to your brand identity, product catalog structure, and performance goals.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    number: "04",
    name: "Cybersecurity Services",
    shortTitle: "Cybersecurity",
    seoTitle: "Cybersecurity Company Sri Lanka — Assessments, Hardening & SIEM",
    seoDescription:
      "Cybersecurity services in Sri Lanka by Xyron Tech. Vulnerability assessments, web & server hardening, and SIEM deployment within clear written scope.",
    keywords: [
      "Cybersecurity Company Sri Lanka",
      "Vulnerability Assessment Sri Lanka",
      "Web Application Security Sri Lanka",
      "SIEM Deployment Sri Lanka",
    ],
    heroHeadline: "Practical security assessments, hardening, and monitoring within clear scope.",
    heroSummary:
      "We help businesses identify vulnerabilities, harden web applications and servers, and deploy practical security monitoring.",
    overview:
      "Security is most effective when built into infrastructure and application lifecycles. Xyron Tech conducts authorized vulnerability assessments, server and cloud hardening, and SIEM setup with clear reporting and remediation guidance.",
    deliverables: [
      {
        title: "Authorized Vulnerability Assessments",
        detail: "Structured testing of web applications and exposed services strictly within written scope.",
      },
      {
        title: "Server & Application Hardening",
        detail: "TLS/HTTPS configuration, security headers, least-privilege access, and dependency hygiene.",
      },
      {
        title: "SIEM & Log Monitoring Setup",
        detail: "Centralized log collection and alerting to improve visibility across infrastructure.",
      },
      {
        title: "Actionable Remediation Reports",
        detail: "Prioritized findings explained clearly for both engineering teams and leadership.",
      },
    ],
    techStack: ["Linux Hardening", "Cloudflare WAF", "SIEM Tooling", "OWASP Testing", "TLS/SSL", "Docker"],
    idealFor: [
      "Companies launching customer-facing web portals or SaaS applications",
      "Organizations in Sri Lanka seeking baseline security hardening and visibility",
      "Engineering teams preparing systems for production or compliance reviews",
    ],
    faqs: [
      {
        question: "How does Xyron Tech conduct cybersecurity assessments?",
        answer:
          "All assessments are performed strictly within a pre-agreed written scope and authorization, focusing on identifying real risks and providing practical remediation steps.",
      },
      {
        question: "Do you help fix the security issues you find?",
        answer:
          "Yes. Beyond reporting, our engineering team can implement server hardening, security headers, authentication fixes, and monitoring.",
      },
    ],
  },
  {
    slug: "ai-automation",
    number: "05",
    name: "AI & Workflow Automation",
    shortTitle: "AI and automation",
    seoTitle: "AI Automation Services Sri Lanka — Chatbots, Search & Workflows",
    seoDescription:
      "AI automation services in Sri Lanka by Xyron Tech. Custom AI chatbots, document search, lead capture, and workflow automation for modern businesses.",
    keywords: [
      "AI Automation Services Sri Lanka",
      "AI Chatbot Development Sri Lanka",
      "Business Workflow Automation Sri Lanka",
      "Machine Learning Sri Lanka",
    ],
    heroHeadline: "Applied AI and workflow automation that saves real operational hours.",
    heroSummary:
      "We build practical AI assistants, document search systems, lead capture flows, and forecasting pipelines integrated into your business tools.",
    overview:
      "Instead of hype, Xyron Tech focuses on measurable automation: reducing manual data entry, accelerating customer responses, and turning internal documents or operational data into actionable answers.",
    deliverables: [
      {
        title: "Customer & Internal AI Assistants",
        detail: "Context-aware chatbots trained on your verified business documentation and FAQs.",
      },
      {
        title: "Document Search & Knowledge Retrieval",
        detail: "Semantic search across PDFs, manuals, and internal records with source citations.",
      },
      {
        title: "Lead Capture & CRM Automation",
        detail: "Automated routing from website, email, and WhatsApp inquiries into structured pipelines.",
      },
      {
        title: "Predictive Forecasting Models",
        detail: "Data-driven demand and operations forecasting tailored to logistics and retail workflows.",
      },
    ],
    techStack: ["Python", "XGBoost", "LLM APIs", "RAG Pipelines", "Node.js", "Webhooks", "Cloudflare Workers"],
    idealFor: [
      "Businesses handling repetitive customer inquiries or manual lead follow-ups",
      "Operations teams needing demand forecasting or automated reporting",
      "Organizations wanting fast internal knowledge search across documents",
    ],
    relatedProjectSlug: "routex",
    faqs: [
      {
        question: "What kind of AI automation does Xyron Tech build?",
        answer:
          "We build custom knowledge-base chatbots, document search tools, automated lead-capture workflows, and machine-learning forecasting models integrated with your existing systems.",
      },
      {
        question: "Can AI workflows connect to WhatsApp, email, and our CRM?",
        answer:
          "Yes. We design API and webhook integrations that connect AI assistants and automation pipelines directly to your communication channels and databases.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    number: "06",
    name: "UI/UX Design & Branding",
    shortTitle: "UI/UX and branding",
    seoTitle: "UI UX Design Company Sri Lanka — Brand Identity & Product Design",
    seoDescription:
      "UI/UX design and branding company in Sri Lanka. Xyron Tech crafts brand identities, wireframes, interactive prototypes, and scalable design systems.",
    keywords: [
      "UI UX Design Company Sri Lanka",
      "Branding Agency Sri Lanka",
      "Product Design Sri Lanka",
      "Design Systems Sri Lanka",
    ],
    heroHeadline: "Clear interfaces and cohesive brand identities built for real users.",
    heroSummary:
      "We design intuitive user journeys, high-contrast visual systems, and interactive prototypes that translate cleanly into production code.",
    overview:
      "Great engineering deserves clear design. Xyron Tech combines brand identity, UX architecture, and accessible UI systems so every website, dashboard, and mobile app feels intentional and effortless to use.",
    deliverables: [
      {
        title: "UI/UX Wireframing & Prototyping",
        detail: "User flows, information architecture, and interactive prototypes validated before build.",
      },
      {
        title: "Design Systems & Component Libraries",
        detail: "Consistent typography, spacing, color tokens, and reusable UI components.",
      },
      {
        title: "Brand Identity & Visual Direction",
        detail: "Logos, color palettes, typography pairings, and digital brand guidelines.",
      },
      {
        title: "Conversion & Accessibility Audits",
        detail: "Improving readability, mobile ergonomics, and contrast across existing products.",
      },
    ],
    techStack: ["Figma", "Design Tokens", "Tailwind CSS", "Motion", "WCAG Accessibility"],
    idealFor: [
      "New brands launching a cohesive digital identity in Sri Lanka or globally",
      "SaaS and mobile teams redesigning complex dashboards for clarity",
      "E-commerce businesses improving mobile conversion rates",
    ],
    relatedProjectSlug: "clothing",
    faqs: [
      {
        question: "Do you handle both UI/UX design and full-stack development?",
        answer:
          "Yes. Designing and building under one roof ensures prototypes translate accurately into fast, responsive production code without handoff friction.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    number: "07",
    name: "Cloud & DevOps Engineering",
    shortTitle: "Cloud and DevOps",
    seoTitle: "Cloud & DevOps Services Sri Lanka — CI/CD, Docker & Hosting",
    seoDescription:
      "Cloud and DevOps engineering in Sri Lanka by Xyron Tech. VPS setup, Docker containerization, CI/CD pipelines, automated backups, and uptime monitoring.",
    keywords: [
      "Cloud and DevOps Sri Lanka",
      "DevOps Services Sri Lanka",
      "CI CD Setup Sri Lanka",
      "Cloudflare & VPS Setup Sri Lanka",
    ],
    heroHeadline: "Reliable cloud infrastructure, automated deployments, and uptime visibility.",
    heroSummary:
      "We configure production servers, Dockerized workloads, CI/CD pipelines, backups, and monitoring so your software stays fast and available.",
    overview:
      "Downtime and manual deployments slow teams down. Xyron Tech sets up clean, reproducible cloud environments with automated testing, zero-downtime releases, and verified backup strategies.",
    deliverables: [
      {
        title: "VPS & Cloud Environment Setup",
        detail: "Structured server provisioning, reverse proxies, SSL automation, and firewall rules.",
      },
      {
        title: "CI/CD Pipelines & Docker",
        detail: "Automated build, test, and deployment workflows with containerized services.",
      },
      {
        title: "Backups & Disaster Recovery",
        detail: "Scheduled database and file backups with tested restore procedures.",
      },
      {
        title: "Performance & Uptime Monitoring",
        detail: "Real-time health checks, edge caching, and latency optimization.",
      },
    ],
    techStack: ["Cloudflare", "Docker", "GitHub Actions", "Linux", "Nginx", "Vercel"],
    idealFor: [
      "Businesses migrating from unreliable shared hosting to dedicated cloud setups",
      "Development teams needing automated CI/CD and staging environments",
      "High-traffic web apps requiring edge caching and uptime monitoring",
    ],
    faqs: [
      {
        question: "Can Xyron Tech manage deployments on Vercel, Cloudflare, or custom VPS?",
        answer:
          "Yes. We configure and maintain deployments across Vercel, Cloudflare, and Linux VPS environments depending on your workload and budget.",
      },
    ],
  },
  {
    slug: "it-consulting-support",
    number: "08",
    name: "IT Consulting & Support",
    shortTitle: "IT support",
    seoTitle: "IT Consulting & Support Sri Lanka — Business Technology Advisory",
    seoDescription:
      "IT consulting and remote support in Sri Lanka by Xyron Tech. Microsoft 365, Google Workspace, small-office networks, and ongoing technical advisory.",
    keywords: [
      "IT Consulting Sri Lanka",
      "IT Support Sri Lanka",
      "Digital Solutions Company Sri Lanka",
      "Google Workspace & Microsoft 365 Sri Lanka",
    ],
    heroHeadline: "Dependable IT consulting, workspace setup, and ongoing technical support.",
    heroSummary:
      "We help businesses choose the right technology stack, configure Microsoft 365 or Google Workspace, and keep daily systems running smoothly.",
    overview:
      "Growing companies need practical technical guidance without bloated retainers. Xyron Tech provides clear IT consulting, workspace administration, network setup, and responsive remote support.",
    deliverables: [
      {
        title: "Technology & Architecture Consulting",
        detail: "Vendor-neutral advice on software build-vs-buy decisions, scalability, and cost control.",
      },
      {
        title: "Microsoft 365 & Google Workspace",
        detail: "Domain email setup, DNS/SPF/DKIM/DMARC authentication, and team access management.",
      },
      {
        title: "Small-Office Network Setup",
        detail: "Reliable office Wi-Fi, segmentation, VPN access, and hardware recommendations.",
      },
      {
        title: "Ongoing Remote Support",
        detail: "Fast troubleshooting, system maintenance, and continuous technical care.",
      },
    ],
    techStack: ["Google Workspace", "Microsoft 365", "DNS & Email Auth", "Networking", "Remote Support"],
    idealFor: [
      "Small and medium businesses in Sri Lanka needing reliable IT support",
      "Companies setting up custom domain email and cloud collaboration tools",
      "Founders seeking technical advisory before investing in custom software",
    ],
    faqs: [
      {
        question: "Do you provide ongoing IT support after a project launches?",
        answer:
          "Yes. We provide ongoing maintenance, security updates, cloud monitoring, and remote IT support for businesses in Sri Lanka and internationally.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}
