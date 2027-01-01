import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import MotionProvider from "@/components/MotionProvider";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Xyron | Web Development, AI & Cybersecurity in Sri Lanka",
    template: "%s | Xyron",
  },
  description:
    "Xyron (also searched as Xyron Tech) delivers web development, custom software, mobile apps, AI automation, and cybersecurity for businesses in Sri Lanka and worldwide at xyron.lk.",
  keywords: [
    "Xyron",
    "Xyron Tech",
    "xyron.lk",
    "Xyron Sri Lanka",
    "Web Development Sri Lanka",
    "AI Automation Services Sri Lanka",
    "Cybersecurity Company Sri Lanka",
    "Software Development Company Sri Lanka",
    "Mobile App Development Sri Lanka",
    "E-commerce Development Sri Lanka",
    "UI UX Design Sri Lanka",
    "IT Consulting Sri Lanka",
    "Digital Solutions for Businesses",
  ],
  authors: [{ name: BRAND.name, url: SITE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BRAND.name,
    title: "Xyron | Web Development, AI & Cybersecurity in Sri Lanka",
    description:
      "Xyron builds websites, custom software, mobile apps, AI automation, and cybersecurity solutions for businesses in Sri Lanka and worldwide. Official site: xyron.lk.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xyron | Web Development, AI & Cybersecurity in Sri Lanka",
    description:
      "Xyron — digital solutions for businesses. Web development, AI automation, and cybersecurity in Sri Lanka (xyron.lk).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B1C1E",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = organizationJsonLd();
  const siteSchema = websiteJsonLd();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/cinamatic_transition_1-mobile.webp"
          type="image/webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/cinamatic_transition_1.webp"
          type="image/webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-[#1B1C1E] text-white antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#F5C64F] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#1B1C1E]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
