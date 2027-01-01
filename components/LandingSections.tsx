"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  BRAND,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  WHATSAPP_URL,
} from "@/lib/site";
import { SERVICE_DETAILS } from "@/lib/services-data";
import SocialLinks from "@/components/SocialLinks";
import GlobeScrollytelling from "@/components/GlobeScrollytelling";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function LandingSections() {
  const technologies = [...new Set(SERVICE_DETAILS.flatMap((service) => service.techStack))];
  const faqs = SERVICE_DETAILS.flatMap((service) => service.faqs).slice(0, 6);

  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden border-t border-white/8 bg-[#242527] py-20 sm:py-28 lg:py-36"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 alignment-grid opacity-35" />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">About Xyron</p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">Digital solutions for businesses.</h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8">
            <p className="body-copy text-lg leading-relaxed">{BRAND.description}</p>
            <p className="body-copy mt-5 leading-relaxed">Xyron works with businesses in Sri Lanka and internationally across software, design, automation, cybersecurity, cloud, and IT support. Project goals and scope are discussed directly before work begins.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-gradient-border rounded-full px-5 py-2.5 text-sm">About Xyron</Link>
              <Link href="/contact" className="text-sm font-medium text-[#FFE3A0] hover:text-white">Talk to Xyron →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION — Clean architectural list */}
      <section
        id="services"
        className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 radial-warm opacity-50"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: REVEAL_EASE }}
            className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 md:flex-row md:items-end"
          >
            <div className="max-w-xl">
              <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                Services
              </p>
              <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-[1.04] tracking-[-0.035em] sm:mt-4 sm:text-5xl lg:text-6xl">
                What we build and support.
              </h2>
            </div>
            <p className="body-copy max-w-sm text-[15px] leading-relaxed sm:text-base">
              Practical engineering across web, software, automation, security and infrastructure.
            </p>
          </motion.div>

          <ul className="divide-y divide-white/8 border-y border-white/8">
            {SERVICES.map((service, idx) => (
              <motion.li
                key={service.number}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.04,
                  ease: REVEAL_EASE,
                }}
                className="group relative flex flex-col gap-2 py-5.5 transition-colors duration-300 hover:bg-white/[0.02] md:grid md:grid-cols-12 md:items-baseline md:gap-8 md:px-4 md:py-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[2px] origin-center scale-y-0 bg-gradient-to-b from-[#FFE3A0] via-[#F5C64F] to-[#C8922E] transition-transform duration-300 ease-out group-hover:scale-y-100"
                />
                <div className="flex items-baseline gap-3 md:contents">
                  <span className="shrink-0 font-display text-xs font-semibold tracking-[0.2em] text-[#F5C64F]/80 md:col-span-1">
                    {service.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-[#FFE3A0] sm:text-2xl md:col-span-5 md:text-[26px]">
                    <Link href={`/services/${service.slug}`} className="focus-visible:text-[#FFE3A0]">
                      {service.title}
                    </Link>
                  </h3>
                </div>
                <p className="body-copy pl-8 text-[14.5px] leading-relaxed sm:text-[15.5px] md:col-span-6 md:pl-0 md:text-base">
                  {service.description}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section id="solutions" className="border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Solutions</p>
          <h2 className="heading-gradient mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">Technology shaped around business needs.</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              ["Digital products", "Websites, mobile applications, portals, and custom software for customer and operational workflows.", "/services/web-development"],
              ["Connected operations", "Integrations, AI-assisted workflows, and automation scoped to repetitive business processes.", "/services/ai-automation"],
              ["Reliable foundations", "Security assessments within written scope, cloud delivery, and ongoing IT support.", "/services/cybersecurity"],
            ].map(([title, description, href], index) => (
              <motion.article key={title} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.55, delay: index * 0.07, ease: REVEAL_EASE }} className="border-t border-[#F5C64F]/40 py-5">
                <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
                <p className="body-copy mt-3 leading-relaxed">{description}</p>
                <Link href={href} className="mt-4 inline-block text-sm text-[#FFE3A0] hover:text-white">Explore capability →</Link>
              </motion.article>
            ))}
          </div>
          <Link href="/solutions" className="mt-5 inline-block text-sm text-white/60 hover:text-[#FFE3A0]">Explore business solutions →</Link>
        </div>
      </section>

      <section id="industries" className="border-t border-white/8 bg-[#242527] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Industries</p>
          <h2 className="heading-gradient mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">Built around the work people need to do.</h2>
          <p className="body-copy mt-4 max-w-2xl leading-relaxed">These examples reflect Xyron’s published capabilities and project portfolio, not exclusive industry specializations.</p>
          <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Retail & e-commerce", "Storefronts, product journeys, and connected commerce."],
              ["Hospitality", "Ordering, reservations, and kitchen workflows."],
              ["Logistics", "Route planning, delivery tracking, and operational data."],
              ["Startups & SMEs", "Web products, custom systems, automation, and IT support."],
            ].map(([title, description], index) => (
              <motion.article key={title} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5, delay: index * 0.06, ease: REVEAL_EASE }} className="border-b border-white/10 py-5">
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="body-copy mt-2 text-sm leading-relaxed">{description}</p>
              </motion.article>
            ))}
          </div>
          <Link href="/industries" className="mt-6 inline-block text-sm text-[#FFE3A0] hover:text-white">Industry use cases →</Link>
        </div>
      </section>

      {/* PROJECTS SECTION — Compact 3-column grid */}
      <section
        id="projects"
        className="relative overflow-x-clip border-t border-white/8 bg-[#242527] py-16 sm:py-20 lg:py-24"
      >
        {/* Anchor alias for legacy /#products links */}
        <span id="products" className="sr-only" aria-hidden="true" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[400px] radial-warm opacity-65"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: REVEAL_EASE }}
            className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
          >
            <div>
              <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                Projects
              </p>
              <h2 className="heading-gradient mt-2.5 font-display text-2xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Selected work.
              </h2>
            </div>
            <p className="body-copy max-w-sm text-[14.5px] leading-relaxed sm:text-[15.5px]">
              Real software platforms built for logistics, fashion retail and hospitality.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: REVEAL_EASE,
                }}
                className="surface-card group flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5"
              >
                <div>
                  <Link
                    href={project.href}
                    aria-label={`Open ${project.title} project page`}
                    className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#161719] p-2.5 sm:h-48"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-auto max-w-full rounded-md object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="mt-4 flex items-center gap-2.5 text-[11px] tracking-[0.18em]">
                    <span className="font-display font-semibold text-[#F5C64F]">
                      {project.number}
                    </span>
                    <span className="h-px w-5 bg-white/15" aria-hidden="true" />
                    <span className="truncate uppercase text-white/50">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="heading-gradient mt-2 font-display text-xl font-bold leading-[1.12] tracking-[-0.02em] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="body-copy mt-2 text-[13.5px] leading-relaxed sm:text-sm">
                    {project.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#1B1C1E]/70 px-2.5 py-0.5 text-[11px] text-white/68"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-white/8 pt-3.5">
                  <Link
                    href={project.href}
                    className="group/btn inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#F5C64F] transition-colors hover:text-[#FFE3A0]"
                  >
                    <span>View {project.title}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL NETWORK (Scrollable Globe Sequence) */}
      <GlobeScrollytelling />

      <section id="why-xyron" className="border-t border-white/8 bg-[#242527] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-5 lg:px-12">
          <div className="lg:col-span-2">
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Why Xyron</p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">Clear scope. Thoughtful engineering.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
            {[
              ["One connected capability set", "Software, design, automation, security, cloud, and support are represented in Xyron's published services."],
              ["Work shaped to the brief", "Requirements, constraints, and priorities are discussed before a project scope is agreed."],
              ["Security with authorization", "Cybersecurity assessments are described as work within a pre-agreed written scope."],
              ["Local and international", "Xyron lists Sri Lanka and worldwide businesses among its service areas."],
            ].map(([title, description], index) => (
              <motion.article key={title} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5, delay: index * 0.06, ease: REVEAL_EASE }} className="border-t border-white/12 pt-4">
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="body-copy mt-2 text-sm leading-relaxed">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 alignment-grid opacity-45" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.7, ease: REVEAL_EASE }} className="mb-12 max-w-2xl sm:mb-16">
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Process</p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-[1.04] sm:mt-4 sm:text-5xl">Four clear stages.</h2>
          </motion.div>
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div aria-hidden="true" className="pointer-events-none absolute top-[18px] right-0 left-0 hidden h-px bg-gradient-to-r from-[#F5C64F]/45 via-white/12 to-transparent lg:block" />
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div key={step.number} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.6, delay: idx * 0.08, ease: REVEAL_EASE }} className="relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
                <div className="relative z-10 inline-flex h-9 items-center rounded-full border border-[#F5C64F]/35 bg-[#1B1C1E] px-3.5 font-display text-xs font-semibold text-[#FFE3A0]">{step.number}</div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white sm:text-2xl">{step.title}</h3>
                <p className="body-copy mt-2.5 text-[14.5px] leading-relaxed sm:text-[15px]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="technologies" className="border-t border-white/8 bg-[#242527] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Technology</p>
          <h2 className="heading-gradient mt-3 font-display text-3xl font-bold sm:text-4xl">Tools selected for the work.</h2>
          <p className="body-copy mt-3 max-w-2xl">These technologies appear in Xyron’s published service and project descriptions. The stack for each engagement depends on its requirements.</p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {technologies.map((technology) => <li key={technology} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-sm text-white/70">{technology}</li>)}
          </ul>
        </div>
      </section>

      <section id="testimonials" className="border-t border-white/8 bg-[#1B1C1E] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">Client feedback</p>
          <h2 className="heading-gradient mt-3 font-display text-3xl font-bold sm:text-4xl">Verified testimonials</h2>
          <p className="body-copy mt-4 max-w-2xl leading-relaxed">No client testimonials have been provided for publication. Xyron’s project pages describe product capabilities and are not presented as client endorsements or measured results.</p>
          <Link href="/testimonials" className="mt-4 inline-block text-sm text-[#FFE3A0] hover:text-white">Testimonial policy →</Link>
        </div>
      </section>

      <section id="faq" className="border-t border-white/8 bg-[#242527] py-20 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
          <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">FAQ</p>
          <h2 className="heading-gradient mt-3 font-display text-3xl font-bold sm:text-5xl">A few useful answers.</h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-6 font-display text-base font-semibold marker:hidden sm:text-lg">
                  <span>{faq.question}</span><span aria-hidden="true" className="float-right text-[#F5C64F] group-open:rotate-45">+</span>
                </summary>
                <p className="body-copy mt-3 max-w-3xl leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
          <Link href="/faq" className="mt-5 inline-block text-sm text-[#FFE3A0] hover:text-white">All frequently asked questions →</Link>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#242527] py-20 sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 radial-warm opacity-95"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: REVEAL_EASE }}
            className="surface-card relative overflow-hidden rounded-[1.75rem] px-5 py-12 text-center sm:rounded-[2rem] sm:px-14 sm:py-20 lg:px-20 lg:py-24"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 h-80 w-[620px] -translate-x-1/2 rounded-full glow-gold-soft"
            />

            <p className="relative z-10 font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
              Contact
            </p>
            <h2 className="heading-gradient relative z-10 mx-auto mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.04] tracking-[-0.035em] sm:mt-5 sm:text-5xl lg:text-6xl">
              Tell us what you need built.
            </h2>
            <p className="body-copy relative z-10 mx-auto mt-4 max-w-lg text-[15px] leading-relaxed sm:mt-5 sm:text-[17px]">
              Reach out on WhatsApp or email to discuss your project, timeline or support needs.
            </p>

            <div className="relative z-10 mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <Link
                href="/request-quote"
                className="btn-gold min-h-[48px] w-full rounded-full px-8 py-3.5 text-sm sm:w-auto"
              >
                Request a Quote
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold min-h-[48px] w-full rounded-full px-8 py-3.5 text-sm sm:w-auto"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="btn-gradient-border min-h-[48px] w-full break-all rounded-full px-6 py-3.5 text-[13px] font-medium sm:w-auto sm:break-normal sm:px-8 sm:text-sm"
              >
                {BRAND.email}
              </a>
            </div>

            <div className="relative z-10 mt-7 flex justify-center sm:mt-8">
              <SocialLinks variant="pill" />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
