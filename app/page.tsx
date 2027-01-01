import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import EmblemScrollytelling from "@/components/EmblemScrollytelling";
import LandingSections from "@/components/LandingSections";
import Footer from "@/components/Footer";
import { faqJsonLd, serviceJsonLd, webPageJsonLd } from "@/lib/seo";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { SITE_URL } from "@/lib/site";

const HOME_TITLE = "Xyron | Web Development, AI & Cybersecurity in Sri Lanka";
const HOME_DESCRIPTION =
  "Xyron (also searched as Xyron Tech) delivers web development, custom software, mobile apps, AI automation, and cybersecurity for businesses in Sri Lanka and worldwide at xyron.lk.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: "Xyron",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage() {
  const pageSchema = webPageJsonLd({
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  });
  const serviceSchemas = SERVICE_DETAILS.map((service) =>
    serviceJsonLd({
      name: service.name,
      description: service.seoDescription,
      path: `/services/${service.slug}`,
      serviceType: service.name,
    })
  );
  const homepageFaqs = SERVICE_DETAILS.flatMap((service) => service.faqs).slice(0, 6);
  const faqSchema = faqJsonLd(homepageFaqs);

  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      {serviceSchemas.map((schema) => (
        <script
          key={schema.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <EmblemScrollytelling />
        <LandingSections />
      </main>
      <Footer />
    </div>
  );
}
