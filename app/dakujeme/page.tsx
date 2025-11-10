import Link from "next/link";

import { logoImg } from "@/src/data/services";
import { SITE_URL } from "@/src/utils/seo";

import type { Metadata } from "next";

const TITLE = "Ďakujeme za objednávku";
const DESCRIPTION =
  "Vaša objednávka bola úspešne odoslaná. Čoskoro Vás budeme kontaktovať e-mailom aj SMS správou.";
const CANONICAL = `${SITE_URL}/dakujeme`;

export const metadata: Metadata = {
  title: `${TITLE} - AR Cleaning`,
  description: DESCRIPTION,
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    title: `${TITLE} - AR Cleaning`,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: "AR Cleaning",
  },
};

export default function DakujemePage() {
  return (
    <>
      <div className="thank-you-page">
        <div className="thank-you-container">
          <div className="thank-you-content">
            <img src={logoImg} alt="AR Cleaning" className="thank-you-logo" />

            <div className="success-icon" aria-hidden="true">
              <div className="checkmark">
                <div className="checkmark-circle" />
                <div className="checkmark-stem" />
                <div className="checkmark-kick" />
              </div>
            </div>

            <h1 className="thank-you-title">{TITLE}!</h1>

            <div className="thank-you-message">
              <p className="main-message">Príde potvrdzovací email aj SMS.</p>

              <div className="contact-info">
                <h3>Máte otázky?</h3>
                <p>arcleaningba@gmail.com</p>
              </div>
            </div>

            <div className="thank-you-actions">
              <Link href="/" className="back-home-btn">
                Späť na hlavnú stránku
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
