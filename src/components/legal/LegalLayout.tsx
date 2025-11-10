import Link from "next/link";

import { logoImg } from "@/src/data/services";
import { SITE_URL } from "@/src/utils/seo";

import type { ReactNode } from "react";

type LegalLayoutProps = {
  title: string;
  children: ReactNode;
};

export function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="legal-page">
      <div className="legal-header">
        <div className="container">
          <Link href="/" className="back-to-home">
            ← Späť na hlavnú stránku
          </Link>
          <img src={logoImg} alt="AR Cleaning" className="logo" />
        </div>
      </div>
      <main className="legal-content">
        <div className="container">
          <h1>{title}</h1>
          {children}
        </div>
      </main>
    </div>
  );
}

type StructuredDataProps = {
  title: string;
  description: string;
  url: string;
};

export function buildLegalStructuredData({ title, description, url }: StructuredDataProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${title} - AR Cleaning`,
    description,
    author: {
      "@type": "Organization",
      name: "AR Cleaning",
    },
    publisher: {
      "@type": "Organization",
      name: "AR Cleaning",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}
