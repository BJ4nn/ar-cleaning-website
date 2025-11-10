import { LegalLayout } from "@/src/components/legal/LegalLayout";
import { getLegalPageMetadata } from "@/src/data/legal/legalMetadata";
import { ochranaOsobnychUdajovContent } from "@/src/data/legal/ochranaOsobnychUdajov";
import { createLegalMetadata } from "@/src/utils/seo";

const { title, description, keywords, path } = getLegalPageMetadata("ochranaOsobnychUdajov");

export const metadata = createLegalMetadata({
  title,
  description,
  keywords,
  path,
  index: false,
});

export default function OchranaOsobnychUdajovPage() {
  return (
    <LegalLayout title={title}>
      {ochranaOsobnychUdajovContent}
    </LegalLayout>
  );
}
