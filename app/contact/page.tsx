import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { BRAND, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site";
import { buildPageMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Xyron",
  description: "Contact Xyron in Sri Lanka about web development, software, AI automation, cybersecurity, and other digital services.",
  path: "/contact",
  keywords: ["Contact Xyron", "Xyron Sri Lanka", "Xyron technology services"],
});

export default function ContactPage() {
  const pageSchema = webPageJsonLd({
    name: "Contact Xyron",
    description: "Contact Xyron about digital services and business technology projects.",
    path: "/contact",
  });

  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8">
        <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F5C64F]">
          Contact
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold sm:text-6xl">
          Contact Xyron
        </h1>
        <p className="body-copy mt-5 max-w-2xl text-lg leading-relaxed">
          Contact Xyron in Sri Lanka to discuss a business website, software or mobile app, AI automation, cybersecurity, or another technology project.
        </p>

        <div className="mt-10 flex flex-col items-start gap-4 border-y border-white/10 py-8">
          <a className="text-lg text-[#FFE3A0] hover:text-white" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <a
            className="text-lg text-[#FFE3A0] hover:text-white"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message Xyron on WhatsApp
          </a>
          <Link className="text-lg text-[#FFE3A0] hover:text-white" href="/#contact">
            Visit the contact section on the homepage
          </Link>
        </div>

        <h2 className="mt-10 font-display text-xl font-semibold">Official social profiles</h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          {SOCIAL_LINKS.map((profile) => (
            <li key={profile.name}>
              <a className="text-[#FFE3A0] hover:text-white" href={profile.href}>
                Xyron on {profile.name}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}