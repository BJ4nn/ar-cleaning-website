import { LegalLayout } from "@/src/components/legal/LegalLayout";
import { getLegalPageMetadata } from "@/src/data/legal/legalMetadata";
import { reklamacnyPoriadokContent } from "@/src/data/legal/reklamacnyPoriadok";
import { createLegalMetadata } from "@/src/utils/seo";

const { title, description, keywords, path } = getLegalPageMetadata("reklamacnyPoriadok");

export const metadata = createLegalMetadata({
  title,
  description,
  keywords,
  path,
  index: false,
});

export default function ReklamacnyPoriadokPage() {
  return (
    <LegalLayout title={title}>
      {reklamacnyPoriadokContent}
    </LegalLayout>
  );
}
