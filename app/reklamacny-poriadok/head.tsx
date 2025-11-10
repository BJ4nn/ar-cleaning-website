import { buildLegalStructuredData } from "@/src/components/legal/LegalLayout";
import { getLegalPageMetadata } from "@/src/data/legal/legalMetadata";
import { SITE_URL } from "@/src/utils/seo";

const { title, description, path } = getLegalPageMetadata("reklamacnyPoriadok");
const CANONICAL = `${SITE_URL}${path}`;

export default function ReklamacnyHead() {
  const jsonLd = buildLegalStructuredData({
    title,
    description,
    url: CANONICAL,
  });

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
