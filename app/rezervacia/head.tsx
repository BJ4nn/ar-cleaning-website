import { SITE_URL } from "@/src/utils/seo";

const TITLE = "Rezervácia termínu";
const DESCRIPTION =
  "Rezervujte si termín pre tepovanie online. Voľné termíny už zajtra v Bratislave a okolí.";

export default function RezervaciaHead() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${TITLE} - AR Cleaning`,
    description: DESCRIPTION,
    url: `${SITE_URL}/rezervacia`,
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
