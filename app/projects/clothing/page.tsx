import type { Metadata } from "next";
import ProjectDetailLayout from "@/components/ProjectDetailLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Moda — Clothing Brand & Online Store",
  description:
    "Moda by Xyron: clothing brand and online store featuring curated seasonal collections, lookbooks and a streamlined checkout experience.",
  path: "/projects/clothing",
  keywords: ["Xyron", "Moda", "E-Commerce Development Sri Lanka", "Xyron Sri Lanka"],
});

export default function ClothingProjectPage() {
  return (
    <ProjectDetailLayout
      title="Moda"
      subtitle="A modern clothing brand and online store built around curated seasonal collections, editorial lookbooks and a streamlined shopping flow."
      projectType="E-Commerce & Brand Platform"
      focus="Editorial UI · Lookbooks · Online store"
      image="/Images/Clothing/clothing.webp"
      imageWidth={880}
      imageHeight={1320}
      imageAlt="Moda clothing brand storefront screenshot"
      imageCaption="Moda fashion storefront — landing page and curated lookbook view"
      orientation="portrait"
      overviewHeadline="Where fashion meets digital craft."
      overviewLead="Moda is designed for contemporary clothing labels looking for a refined editorial web presence paired with modern e-commerce engineering."
      overviewBody="Shoppers can browse seasonal drops, explore styling looks, choose sizes and colour variants, and complete orders smoothly across mobile and desktop."
      featuresHeadline="Built for modern apparel brands."
      features={[
        {
          number: "01",
          title: "Editorial lookbooks",
          description:
            "Showcase seasonal collections with clean typography, full-bleed photography and curated merchandising.",
        },
        {
          number: "02",
          title: "Cart and checkout",
          description:
            "Streamlined cart drawer with live subtotals, quick size and colour selection, and payment integration.",
        },
        {
          number: "03",
          title: "Mobile-first layout",
          description:
            "Responsive browsing designed for smartphone shoppers with quick navigation and fast page loads.",
        },
        {
          number: "04",
          title: "Brand storytelling",
          description:
            "Structured content sections to present collection details, fabrics and brand identity.",
        },
      ]}
      techHeadline="Built for speed and clarity."
      techBody="Modern frontend frameworks, styling tools and checkout workflows tailored for online retail."
      technologies={[
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Stripe",
        "Framer Motion",
      ]}
      summaryHeadline="A cohesive retail storefront."
      summaryLead="Moda equips clothing brands to present their collections cleanly while making online ordering effortless."
      summaryBody="From mobile discovery to checkout, each screen keeps focus on product imagery and straightforward navigation."
      summaryTags={[
        "Lookbook showcase",
        "Online store",
        "Variant selector",
        "Mobile-first",
        "Checkout flow",
      ]}
      ctaHeadline="Building a clothing brand or online store?"
      ctaBody="Tell us about your products and we'll plan the right storefront for your business."
    />
  );
}
