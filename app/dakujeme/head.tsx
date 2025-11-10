import { SITE_URL } from "@/src/utils/seo";

const TITLE = "Ďakujeme za objednávku";
const DESCRIPTION =
  "Vaša objednávka bola úspešne odoslaná. Čoskoro Vás budeme kontaktovať e-mailom aj SMS správou.";
const CANONICAL = `${SITE_URL}/dakujeme`;

export default function DakujemeHead() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${TITLE} - AR Cleaning`,
    description: DESCRIPTION,
    url: CANONICAL,
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
