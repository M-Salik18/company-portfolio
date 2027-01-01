import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getServiceBySlug, SERVICE_DETAILS } from "@/lib/services-data";
import { absoluteUrl, buildPageMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICE_DETAILS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceSchema = serviceJsonLd({
    name: service.name,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    serviceType: service.name,
  });
  const faqSchema = faqJsonLd(service.faqs);

  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-[1100px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
        <Link href="/about" className="text-sm text-[#FFE3A0] hover:text-white">
          About Xyron
        </Link>
        <p className="mt-8 font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F5C64F]">
          Xyron services / {service.number}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">
          {service.name}
        </h1>
        <p className="body-copy mt-5 max-w-3xl text-lg leading-relaxed">
          {service.heroSummary}
        </p>
        <p className="body-copy mt-8 max-w-3xl leading-relaxed">{service.overview}</p>

        <section className="mt-14 border-t border-white/10 pt-9" aria-labelledby="deliverables">
          <h2 id="deliverables" className="font-display text-2xl font-semibold sm:text-3xl">
            What Xyron provides
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li key={item.title}>
                <h3 className="font-display text-lg font-semibold text-[#FFE3A0]">{item.title}</h3>
                <p className="body-copy mt-2 leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-white/10 pt-9" aria-labelledby="service-faq">
          <h2 id="service-faq" className="font-display text-2xl font-semibold sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-white/10">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="py-5">
                <h3 className="font-display text-lg font-semibold">{faq.question}</h3>
                <p className="body-copy mt-2 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-white/10 pt-9" aria-labelledby="service-contact">
          <h2 id="service-contact" className="font-display text-2xl font-semibold sm:text-3xl">
            Discuss a project with Xyron
          </h2>
          <p className="body-copy mt-3">
            <Link href={absoluteUrl("/#contact")} className="text-[#FFE3A0] hover:text-white">
              Contact Xyron
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}