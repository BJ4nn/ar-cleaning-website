import ReservationContent from "@/src/components/reservation/ReservationContent";
import { createLegalMetadata } from "@/src/utils/seo";

const TITLE = "Rezervácia termínu";

export const metadata = createLegalMetadata({
  title: TITLE,
  description:
    "📅 Rezervujte si termín pre tepovanie online ✅ Voľné termíny už zajtra ✅ Výber času podľa vás ✅ Bratislava a okolie ✅ Jednoduché objednanie cez kalendár",
  keywords: [
    "rezervácia termínu",
    "objednávka tepovanie",
    "kalendár služieb",
    "AR Cleaning termín",
    "tepovanie Bratislava objednať",
  ],
  path: "/rezervacia",
  index: false,
});

export default function RezervaciaPage() {
  return (
    <>
      <ReservationContent />
    </>
  );
}
