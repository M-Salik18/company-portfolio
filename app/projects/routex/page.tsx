import type { Metadata } from "next";
import ProjectDetailLayout from "@/components/ProjectDetailLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RouteX — Logistics Management System",
  description:
    "RouteX by Xyron: logistics management with route optimisation, delivery tracking, inventory management and AI forecasting.",
  path: "/projects/routex",
  keywords: ["Xyron", "RouteX", "Logistics Management System", "Xyron Sri Lanka"],
});

export default function RouteXPage() {
  return (
    <ProjectDetailLayout
      title="RouteX"
      subtitle="A logistics management platform connecting delivery operations, route optimisation, tracking, inventory and AI-powered forecasting."
      projectType="Logistics Management System"
      focus="Web dashboard · Route optimisation · AI forecasting"
      image="/Images/RouteX/login.webp"
      imageWidth={1280}
      imageHeight={656}
      imageAlt="RouteX login portal"
      imageCaption="RouteX login portal — logistics management gateway"
      orientation="landscape"
      overviewHeadline="Bringing logistics operations together."
      overviewLead="RouteX is a logistics platform designed to bring important delivery and business operations into one connected system. It combines management tools, vehicle routing and forecasting features to support daily workflows."
      overviewBody="The platform includes tools for managing orders, planning routes, monitoring vehicles, handling inventory and reviewing forecasts."
      featuresHeadline="Designed around real workflows."
      features={[
        {
          number: "01",
          title: "Route optimisation",
          description:
            "Plan delivery routes with an optimisation service built to support logistics operations.",
        },
        {
          number: "02",
          title: "Vehicle tracking",
          description:
            "Monitor vehicle locations and delivery progress through the tracking system.",
        },
        {
          number: "03",
          title: "Inventory and orders",
          description:
            "Manage orders and inventory information in one connected platform.",
        },
        {
          number: "04",
          title: "Forecasting",
          description:
            "Use forecasting capabilities to support stock planning and operational decisions.",
        },
      ]}
      techHeadline="Built with modern tools."
      techBody="Technologies used across the platform's web, backend and machine-learning components."
      technologies={[
        "Express.js",
        "Flutter",
        "Python",
        "XGBoost",
        "Cloudflare",
        "D1",
      ]}
      summaryHeadline="One connected logistics experience."
      summaryLead="RouteX brings together core elements of delivery operations inside a focused, secure interface."
      summaryBody="Route optimisation, tracking, inventory coordination and forecasting help operations teams coordinate deliveries clearly and efficiently."
      summaryTags={[
        "Web dashboard",
        "Route optimisation",
        "Delivery tracking",
        "Forecasting",
        "Inventory management",
      ]}
      ctaHeadline="Need a logistics or operations platform?"
      ctaBody="Let's discuss how we can build a system tailored to your workflows."
    />
  );
}
