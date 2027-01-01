import { BLOG_POSTS } from "@/lib/blog";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { BRAND, PROJECTS, SITE_URL, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site";

function markdownLink(label: string, url: string): string {
  return `[${label}](${url})`;
}

export function GET() {
  const serviceLinks = SERVICE_DETAILS.map(
    (service) => `- ${markdownLink(service.name, `${SITE_URL}/services/${service.slug}`)}: ${service.seoDescription}`
  );
  const projectLinks = PROJECTS.map(
    (project) => `- ${markdownLink(project.title, `${SITE_URL}${project.href}`)}: ${project.summary}`
  );
  const faqItems = SERVICE_DETAILS.flatMap((service) => service.faqs)
    .map((faq) => `- **${faq.question}** ${faq.answer}`);
  const articleLinks = BLOG_POSTS.map(
    (post) => `- ${markdownLink(post.title, `${SITE_URL}/articles/${post.slug}`)}: ${post.description}`
  );
  const socialLinks = SOCIAL_LINKS.map(
    (profile) => `- ${markdownLink(profile.name, profile.href)}`
  );

  const content = [
    `# ${BRAND.name}`,
    "",
    `Official website: ${SITE_URL}`,
    "",
    `> ${BRAND.description}`,
    "",
    "## Services and capabilities",
    ...serviceLinks,
    "",
    "## Projects and case studies",
    ...projectLinks,
    "",
    "## Published articles",
    ...articleLinks,
    "",
    "## About and contact",
    `- ${markdownLink("About Xyron", `${SITE_URL}/about`)}`,
    `- ${markdownLink("Contact Xyron", `${SITE_URL}/contact`)}`,
    `- Email: ${BRAND.email}`,
    `- WhatsApp: ${WHATSAPP_URL}`,
    "",
    "## Official social profiles",
    ...socialLinks,
    "",
    "## Frequently asked questions",
    ...faqItems,
    "",
    `## Search names\nXyron is the official brand name. Xyron Tech is an alternate search term. The official domain is xyron.lk.`,
    "",
    `Full content reference: ${SITE_URL}/llms-full.txt`,
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}