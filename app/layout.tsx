import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CustomCursor } from "@/src/components/ui/CustomCursor";
import SmoothScroll from "@/src/components/ui/SmoothScroll";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mkdigital.co.in";
const SITE_NAME = "MK Digital";
const OG_IMAGE = `${SITE_URL}/images/og-image.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${SITE_NAME} - Best Digital Marketing Agency | SEO, Web Design & Ecommerce`,
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "MK Digital is a results-driven digital marketing agency. We build high-converting websites, run SEO campaigns that rank, and deliver e-commerce solutions that sell. Get more customers — grow your business online.",

  keywords: [
    "digital marketing agency",
    "SEO agency India",
    "web design and development",
    "ecommerce website development",
    "local SEO services",
    "Google Ads management",
    "social media marketing",
    "digital marketing company India",
    "website design agency",
    "conversion rate optimisation",
    "MK Digital",
    "SEO company",
    "online marketing agency",
    "branding agency India",
  ],

  authors: [{ name: "MK Digital", url: SITE_URL }],
  creator: "MK Digital",
  publisher: "MK Digital",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - Digital Marketing Agency | SEO, Web Design & Ecommerce`,
    description:
      "MK Digital is a results-driven digital marketing agency. We build high-converting websites, run SEO campaigns that rank, and deliver e-commerce solutions that sell.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "MK Digital - Digital Marketing Agency",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} -  Digital Marketing Agency | SEO, Web Design & Ecommerce`,
    description:
      "MK Digital is a results-driven digital marketing agency. We build high-converting websites, run SEO campaigns that rank, and deliver e-commerce solutions that sell.",
    images: [OG_IMAGE],
    creator: "@mkdigital",
    site: "@mkdigital",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  manifest: "/site.webmanifest",

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#0a0a0a" },
  ],
};

/* ── JSON-LD Schemas ──────────────────────────────────────── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/og-image.webp`,
    width: 512,
    height: 512,
  },
  description:
    "MK Digital is a results-driven digital marketing agency offering SEO, web design, e-commerce development, and branding services that help businesses grow online.",
  foundingDate: "2023",
  knowsAbout: [
    "Search Engine Optimisation",
    "Web Design and Development",
    "E-commerce Development",
    "Digital Marketing",
    "Branding",
    "Google Ads",
    "Social Media Marketing",
    "Local SEO",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Design & Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & Identity" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads Management" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Marketing" } },
    ],
  },
  sameAs: [
    "https://www.instagram.com/mkdigital",
    "https://www.linkedin.com/company/mkdigital",
    "https://www.facebook.com/mkdigital",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: "MK Digital — Best Digital Marketing Agency",
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#localbusiness`,
  name: SITE_NAME,
  image: OG_IMAGE,
  url: SITE_URL,
  description:
    "MK Digital is a results-driven digital marketing agency offering SEO, web design, e-commerce, and branding services.",
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Credit Card, UPI, Bank Transfer",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "AdministrativeArea", name: "Indore" },
    { "@type": "AdministrativeArea", name: "Mumbai" },
    { "@type": "AdministrativeArea", name: "Delhi" },
    { "@type": "AdministrativeArea", name: "Bangalore" },
    { "@type": "AdministrativeArea", name: "Pune" },
  ],
  knowsLanguage: ["English", "Hindi"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-body antialiased">
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
