import { BLOG_POSTS } from "@/lib/blog";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { BRAND, PROJECTS, SITE_URL, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site";

export function GET() {
  const content = [
    `# ${BRAND.name} — Full Reference`,
    "",
    `Official domain: ${SITE_URL}`,
    `Official brand: ${BRAND.name}`,
    "Alternate search term: Xyron Tech",
    "",
    `## Business description\n${BRAND.description}`,
    "",
    "## Services",
    ...SERVICE_DETAILS.flatMap((service) => [
      `### ${service.name}`,
      `URL: ${SITE_URL}/services/${service.slug}`,
      service.seoDescription,
      service.overview,
      `Technology stack: ${service.techStack.join(", ")}.`,
      `Ideal for: ${service.idealFor.join("; ")}.`,
      "Capabilities:",
      ...service.deliverables.map((item) => `- ${item.title}: ${item.detail}`),
      "Frequently asked questions:",
      ...service.faqs.map((faq) => `- **${faq.question}** ${faq.answer}`),
      "",
    ]),
    "## Projects and case studies",
    ...PROJECTS.map(
      (project) => `- [${project.title}](${SITE_URL}${project.href}): ${project.summary}`
    ),
    "",
    "## Published articles",
    ...BLOG_POSTS.flatMap((post) => [
      `### [${post.title}](${SITE_URL}/articles/${post.slug})`,
      `Published: ${post.publishedAt} | Category: ${post.category}`,
      post.description,
      ...post.sections.flatMap((section) => [
        `#### ${section.heading}`,
        ...section.paragraphs,
      ]),
      "",
    ]),
    "## About and contact",
    `- About: ${SITE_URL}/about`,
    `- Contact: ${SITE_URL}/contact`,
    `- Email: ${BRAND.email}`,
    `- WhatsApp: ${WHATSAPP_URL}`,
    "",
    "## Official social profiles",
    ...SOCIAL_LINKS.map((profile) => `- [${profile.name}](${profile.href})`),
    "",
    "## Search names",
    "Xyron is the official brand name. Xyron Tech is an alternate search term. Xyron Sri Lanka and xyron.lk refer to Xyron and its official website.",
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}