import type { Metadata } from "next";
import ProjectDetailLayout from "@/components/ProjectDetailLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DineFlow — Restaurant Management System",
  description:
    "DineFlow by Xyron: restaurant ordering, table reservations, live kitchen workflow and analytics in one platform.",
  path: "/projects/restaurant",
  keywords: ["Xyron", "DineFlow", "Restaurant Management System", "Xyron Sri Lanka"],
});

export default function RestaurantProjectPage() {
  return (
    <ProjectDetailLayout
      title="DineFlow"
      subtitle="A restaurant management platform connecting digital menu ordering, table reservations, live kitchen workflow and analytics."
      projectType="Restaurant Management System"
      focus="Digital menus · Table bookings · Kitchen workflow"
      image="/Images/Restuarant/restuarant.webp"
      imageWidth={1000}
      imageHeight={1000}
      imageAlt="DineFlow restaurant platform screenshot"
      imageCaption="DineFlow restaurant management — customer ordering and reservation portal"
      orientation="square"
      overviewHeadline="Coordinating dining and kitchen workflow."
      overviewLead="DineFlow brings digital menu ordering, table seating and live kitchen communication into one connected hospitality system."
      overviewBody="Whether handling dine-in guests or takeaway orders, front-of-house staff and kitchen stations stay aligned on live ticket status."
      featuresHeadline="Built for busy kitchen and floor teams."
      features={[
        {
          number: "01",
          title: "Digital menu ordering",
          description:
            "Clear visual dish catalogues with dietary filters, custom add-ons, pricing options and specials.",
        },
        {
          number: "02",
          title: "Table reservations",
          description:
            "Online booking flow with floorplan capacity handling and automated guest confirmations.",
        },
        {
          number: "03",
          title: "Live kitchen display",
          description:
            "Real-time WebSocket ticket routing directly to prep stations with preparation status timers.",
        },
        {
          number: "04",
          title: "Dining analytics",
          description:
            "Reporting on busy hours, popular dishes and order activity to support day-to-day planning.",
        },
      ]}
      techHeadline="Real-time architecture."
      techBody="Low-latency WebSocket updates paired with structured relational data and caching."
      technologies={[
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "WebSocket",
        "Tailwind CSS",
        "Redis",
      ]}
      summaryHeadline="Connected hospitality operations."
      summaryLead="DineFlow helps restaurants reduce ordering friction and keep kitchen tickets synchronised."
      summaryBody="A single system handles menus, reservations, kitchen display routing and operational visibility."
      summaryTags={[
        "Digital menu ordering",
        "Table booking",
        "Kitchen display",
        "WebSocket sync",
        "Reporting",
      ]}
      ctaHeadline="Need custom software for your business?"
      ctaBody="Let's build a focused system around the way your team works."
    />
  );
}
