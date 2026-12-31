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
import SocialLinks from "@/components/SocialLinks";
import GlobeScrollytelling from "@/components/GlobeScrollytelling";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function LandingSections() {
  return (
    <>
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
            initial={{ opacity: 0, y: 24 }}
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
                initial={{ opacity: 0, y: 18 }}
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
                    {service.title}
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
            initial={{ opacity: 0, y: 20 }}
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
                initial={{ opacity: 0, y: 22 }}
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

      {/* PROCESS SECTION */}
      <section
        id="process"
        className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-45"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: REVEAL_EASE }}
            className="mb-12 max-w-2xl sm:mb-16"
          >
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
              Process
            </p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-[1.04] tracking-[-0.035em] sm:mt-4 sm:text-5xl">
              Four clear stages.
            </h2>
          </motion.div>

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18px] right-0 left-0 hidden h-px bg-gradient-to-r from-[#F5C64F]/45 via-white/12 to-transparent lg:block"
            />
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: REVEAL_EASE,
                }}
                className="relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
              >
                <div className="relative z-10 inline-flex h-9 items-center rounded-full border border-[#F5C64F]/35 bg-[#1B1C1E] px-3.5 font-display text-xs font-semibold tracking-[0.18em] text-[#FFE3A0]">
                  {step.number}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl lg:mt-6">
                  {step.title}
                </h3>
                <p className="body-copy mt-2.5 text-[14.5px] leading-relaxed sm:mt-3 sm:text-[15px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL NETWORK (Scrollable Globe Sequence) */}
      <GlobeScrollytelling />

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
            initial={{ opacity: 0, y: 28 }}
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
