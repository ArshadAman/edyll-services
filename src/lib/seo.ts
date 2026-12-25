import type { Metadata } from "next";

export const SITE_URL = "https://edyllservices.in";
export const SITE_NAME = "Edyll Services";
export const CONTACT_EMAIL = "edyll.services@gmail.com";

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: `${SITE_URL}/brand/Edyll Services Teal Wave Branding.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Custom Software & MVP Engineering`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/brand/Edyll Services Teal Wave Branding.png`],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: `${SITE_URL}/brand/Edyll Services Geometric Logo-3.png`,
    image: `${SITE_URL}/brand/Edyll Services Teal Wave Branding.png`,
    description:
      "Edyll Services is a custom software and MVP product engineering partner helping founders, startups, and growing businesses build and ship production-ready web apps, SaaS platforms, mobile apps, and AI features in 4–6 weeks with 100% client code and IP ownership.",
    areaServed: "Worldwide",
    knowsAbout: [
      "MVP Development",
      "Custom Software Engineering",
      "SaaS Platforms",
      "Mobile App Development",
      "AI Features & Automation",
      "FinTech & Crypto Escrow Platforms",
      "GST Billing & ERP Software",
      "Next.js & TypeScript",
      "React Native & Flutter",
      "Cloudflare Workers",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "sales",
      availableLanguage: ["English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software & MVP Engineering Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "MVP Design & Build",
            url: `${SITE_URL}/services/mvp-design-build`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Web & SaaS Platforms",
            url: `${SITE_URL}/services/web-saas-platforms`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Development",
            url: `${SITE_URL}/services/mobile-apps`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Features & Automation",
            url: `${SITE_URL}/services/ai-features`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Product UI/UX & Prototyping",
            url: `${SITE_URL}/services/ui-ux-prototyping`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Launch, Hosting & Iteration",
            url: `${SITE_URL}/services/launch-hosting-scale`,
          },
        },
      ],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Custom software engineering and MVP development partner helping founders ship production-ready software in 4–6 weeks.",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
