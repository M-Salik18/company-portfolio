import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { BRAND, SERVICES, SOCIAL_LINKS } from "@/lib/site";
import { buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Xyron",
  description: BRAND.description,
  path: "/about",
  keywords: ["Xyron", "Xyron Tech", "Xyron Sri Lanka", "Digital Solutions for Businesses"],
});

export default function AboutPage() {
  const pageSchema = webPageJsonLd({
    name: "About Xyron",
    description: BRAND.description,
    path: "/about",
  });

  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-[1100px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
        <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F5C64F]">
          About
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-6xl">
          Xyron – Digital Solutions for Businesses
        </h1>
        <p className="body-copy mt-6 max-w-3xl text-lg leading-relaxed">
          {BRAND.description}
        </p>

        <section className="mt-16 border-t border-white/10 pt-10" aria-labelledby="about-services">
          <h2 id="about-services" className="font-display text-2xl font-semibold sm:text-3xl">
            Services and capabilities
          </h2>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {SERVICES.map((service) => (
              <li key={service.slug} className="py-5">
                <Link
                  href={`/services/${service.slug}`}
                  className="font-display text-lg font-semibold text-[#FFE3A0] hover:text-white"
                >
                  {service.title}
                </Link>
                <p className="body-copy mt-1">{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-white/10 pt-10" aria-labelledby="about-contact">
          <h2 id="about-contact" className="font-display text-2xl font-semibold sm:text-3xl">
            Contact Xyron
          </h2>
          <p className="body-copy mt-4">
            Email <a className="text-[#FFE3A0]" href={`mailto:${BRAND.email}`}>{BRAND.email}</a> or use the{" "}
            <Link className="text-[#FFE3A0]" href="/contact">Xyron contact page</Link>.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {SOCIAL_LINKS.map((profile) => (
              <li key={profile.name}>
                <a className="text-[#FFE3A0] hover:text-white" href={profile.href}>
                  Xyron on {profile.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}