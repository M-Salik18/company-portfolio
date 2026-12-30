"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND, WHATSAPP_URL } from "@/lib/site";

export interface ProjectFeature {
  number: string;
  title: string;
  description: string;
}

export interface ProjectDetailProps {
  title: string;
  subtitle: string;
  projectType: string;
  focus: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageCaption: string;
  orientation: "landscape" | "portrait" | "square";
  overviewHeadline: string;
  overviewLead: string;
  overviewBody: string;
  featuresHeadline: string;
  features: ProjectFeature[];
  techHeadline: string;
  techBody: string;
  technologies: string[];
  summaryHeadline: string;
  summaryLead: string;
  summaryBody: string;
  summaryTags: string[];
  ctaHeadline: string;
  ctaBody: string;
}

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectDetailLayout(props: ProjectDetailProps) {
  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <Navbar />

      <main id="main-content" className="relative pt-20 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[680px] radial-warm opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 alignment-grid opacity-35"
        />

        {/* HERO */}
        <section className="relative z-10 mx-auto max-w-[1400px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28">
          <div className="mb-10">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-white/55 transition-colors duration-300 hover:text-[#FFE3A0]"
            >
              <span aria-hidden="true">←</span>
              <span>All projects</span>
            </Link>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: REVEAL_EASE }}
              className="lg:col-span-8"
            >
              <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                Project case study
              </p>
              <h1 className="heading-gradient mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                {props.title}
              </h1>
              <p className="body-copy mt-5 max-w-2xl text-base leading-[1.65] sm:mt-6 sm:text-xl">
                {props.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: REVEAL_EASE }}
              className="surface-card rounded-2xl p-6 lg:col-span-4"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5C64F]/85">
                Project type
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white">
                {props.projectType}
              </p>
              <div className="my-5 h-px bg-white/8" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5C64F]/85">
                Focus
              </p>
              <p className="body-copy mt-2 text-sm leading-relaxed">
                {props.focus}
              </p>
            </motion.div>
          </div>

          {/* UNCROPPED SHOWCASE */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: REVEAL_EASE }}
            className="mt-14"
          >
            <div className="surface-card flex items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-7">
              <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl bg-[#161719] p-3 sm:p-6">
                <img
                  src={props.image}
                  alt={props.imageAlt}
                  width={props.imageWidth}
                  height={props.imageHeight}
                  fetchPriority="high"
                  decoding="async"
                  className={`block h-auto w-full rounded-xl object-contain ${
                    props.orientation === "portrait"
                      ? "max-w-[520px]"
                      : props.orientation === "square"
                      ? "max-w-[680px]"
                      : "max-w-full"
                  }`}
                />
              </div>
            </div>
            <figcaption className="mt-4 text-xs tracking-[0.04em] text-white/45">
              {props.imageCaption}
            </figcaption>
          </motion.figure>
        </section>

        {/* OVERVIEW */}
        <section className="cv-auto relative z-10 border-t border-white/8 bg-[#242527] py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: REVEAL_EASE }}
              className="lg:col-span-5"
            >
              <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                01 / Overview
              </p>
              <h2 className="heading-gradient mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                {props.overviewHeadline}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
              className="lg:col-span-7 lg:pl-8"
            >
              <p className="text-lg leading-[1.7] text-white/85">
                {props.overviewLead}
              </p>
              <p className="body-copy mt-5 text-base leading-[1.75]">
                {props.overviewBody}
              </p>
            </motion.div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="cv-auto relative z-10 border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="mb-14 max-w-2xl">
              <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                02 / Core capabilities
              </p>
              <h2 className="heading-gradient mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                {props.featuresHeadline}
              </h2>
            </div>

            <div className="divide-y divide-white/8 border-y border-white/8">
              {props.features.map((feature, idx) => (
                <motion.article
                  key={feature.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: REVEAL_EASE,
                  }}
                  className="flex flex-col gap-2 py-6 md:grid md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
                >
                  <div className="flex items-baseline gap-3 md:contents">
                    <span className="shrink-0 font-display text-xs font-semibold tracking-[0.2em] text-[#F5C64F]/80 md:col-span-1">
                      {feature.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl md:col-span-4">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="body-copy pl-8 text-[15px] leading-relaxed md:col-span-7 md:pl-0 md:text-base">
                    {feature.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY & SUMMARY */}
        <section className="cv-auto relative z-10 border-t border-white/8 bg-[#242527] py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] space-y-20 px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                  03 / Technology
                </p>
                <h2 className="heading-gradient mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl">
                  {props.techHeadline}
                </h2>
                <p className="body-copy mt-4 text-base leading-relaxed">
                  {props.techBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 lg:col-span-7 lg:pl-8">
                {props.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-[#1B1C1E]/80 px-4 py-2 text-sm text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-px bg-white/8" />

            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                  04 / Summary
                </p>
                <h2 className="heading-gradient mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl">
                  {props.summaryHeadline}
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pl-8">
                <p className="text-lg leading-[1.7] text-white/85">
                  {props.summaryLead}
                </p>
                <p className="body-copy mt-4 text-base leading-[1.75]">
                  {props.summaryBody}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {props.summaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#1B1C1E]/60 px-3.5 py-1.5 text-xs text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cv-auto relative z-10 border-t border-white/8 bg-[#1B1C1E] py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="surface-card relative overflow-hidden rounded-[2rem] px-7 py-14 text-center sm:px-14 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full glow-gold-soft"
              />
              <p className="relative z-10 font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F5C64F]">
                {BRAND.name} / Selected work
              </p>
              <h2 className="heading-gradient relative z-10 mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
                {props.ctaHeadline}
              </h2>
              <p className="body-copy relative z-10 mx-auto mt-4 max-w-lg text-base leading-relaxed">
                {props.ctaBody}
              </p>
              <div className="relative z-10 mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full rounded-full px-8 py-3.5 text-sm sm:w-auto"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  href="/#projects"
                  className="btn-gradient-border w-full rounded-full px-8 py-3.5 text-sm font-medium sm:w-auto"
                >
                  Back to all projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
