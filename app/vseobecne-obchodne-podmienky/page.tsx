import { LegalLayout } from "@/src/components/legal/LegalLayout";
import { getLegalPageMetadata } from "@/src/data/legal/legalMetadata";
import { vseobecneObchodnePodmienkyContent } from "@/src/data/legal/vseobecneObchodnePodmienky";
import { createLegalMetadata } from "@/src/utils/seo";

const { title, description, keywords, path } = getLegalPageMetadata("vseobecneObchodnePodmienky");

export const metadata = createLegalMetadata({
  title,
  description,
  keywords,
  path,
  index: false,
});

export default function VseobecneObchodnePodmienkyPage() {
  return (
    <LegalLayout title={title}>
      {vseobecneObchodnePodmienkyContent}
    </LegalLayout>
  );
}
