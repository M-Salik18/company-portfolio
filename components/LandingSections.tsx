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

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function LandingSections() {
  return (
    <>
      {/* PROJECTS SECTION — One large uncropped row each */}
      <section
        id="projects"
        className="relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-36"
      >
        {/* Anchor alias for legacy /#products links */}
        <span id="products" className="sr-only" aria-hidden="true" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] radial-warm opacity-75"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: REVEAL_EASE }}
            className="mb-12 max-w-2xl sm:mb-20"
          >
            <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
              Projects
            </p>
            <h2 className="heading-gradient mt-3 font-display text-3xl font-bold leading-[1.04] tracking-[-0.035em] sm:mt-4 sm:text-5xl lg:text-6xl">
              Selected work.
            </h2>
            <p className="body-copy mt-4 text-[15px] leading-relaxed sm:mt-5 sm:text-[17px]">
              Real software platforms built for logistics, fashion retail and hospitality.
            </p>
          </motion.div>

          <div className="divide-y divide-white/8 border-y border-white/8">
            {PROJECTS.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.75, ease: REVEAL_EASE }}
                  className="group grid items-center gap-8 py-12 sm:gap-10 sm:py-18 lg:grid-cols-12 lg:gap-14 lg:py-22"
                >
                  {/* Copy column */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2 lg:pl-6" : "lg:pr-6"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] sm:text-xs sm:tracking-[0.22em]">
                      <span className="font-display font-semibold text-[#F5C64F]">
                        {project.number}
                      </span>
                      <span className="h-px w-7 bg-white/15 sm:w-8" aria-hidden="true" />
                      <span className="uppercase text-white/50">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="heading-gradient mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:mt-5 sm:text-4xl lg:text-5xl">
                      {project.title}
                    </h3>

                    <p className="body-copy mt-3.5 max-w-md text-[15px] leading-[1.7] sm:mt-5 sm:text-[17px]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-[#242527]/70 px-2.5 py-1 text-[11.5px] text-white/70 sm:px-3 sm:text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 sm:mt-9">
                      <Link
                        href={project.href}
                        className="btn-gradient-border group/btn min-h-[46px] w-full rounded-full px-6 py-3 text-sm font-medium sm:w-auto"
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
                  </div>

                  {/* Screenshot column — always uncropped */}
                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <Link
                      href={project.href}
                      aria-label={`Open ${project.title} project page`}
                      className="surface-card block overflow-hidden rounded-2xl p-2.5 sm:rounded-3xl sm:p-5 lg:p-6"
                    >
                      <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[#161719] p-2 sm:p-4">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={project.imageWidth}
                          height={project.imageHeight}
                          loading="lazy"
                          decoding="async"
                          className={`block h-auto w-full rounded-lg object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] ${
                            project.orientation === "portrait"
                              ? "max-w-[380px] sm:max-w-[440px]"
                              : project.orientation === "square"
                              ? "max-w-[560px]"
                              : "max-w-full"
                          }`}
                        />
                      </div>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION — Clean architectural list */}
      <section
        id="services"
        className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#242527] py-20 sm:py-28 lg:py-36"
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

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="cv-auto relative overflow-x-clip border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28 lg:py-36"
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
          </motion.div>
        </div>
      </section>
    </>
  );
}
