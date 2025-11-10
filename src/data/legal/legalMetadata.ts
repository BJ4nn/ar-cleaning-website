export const legalPagesMetadata = {
  ochranaOsobnychUdajov: {
    title: "Ochrana osobných údajov",
    description:
      "Zásady ochrany osobných údajov spoločnosti AR Cleaning v súlade s GDPR. Ako spracúvame a chránime vaše osobné údaje pri poskytovaní služieb tepovanie.",
    keywords: [
      "ochrana osobných údajov",
      "GDPR",
      "spracovanie údajov",
      "súkromie",
      "AR Cleaning privacy policy",
      "osobné údaje",
    ],
    path: "/ochrana-osobnych-udajov",
  },
  reklamacnyPoriadok: {
    title: "Reklamačný poriadok",
    description:
      "Reklamačný poriadok spoločnosti AR Cleaning pre služby tepovanie sedačiek, matracov a kobercov. Podmienky reklamácie a garancia spokojnosti.",
    keywords: [
      "reklamačný poriadok",
      "reklamácia služieb",
      "AR Cleaning reklamácia",
      "garancia tepovanie",
      "podmienky reklamácie",
    ],
    path: "/reklamacny-poriadok",
  },
  vseobecneObchodnePodmienky: {
    title: "Všeobecné obchodné podmienky",
    description:
      "Všeobecné obchodné podmienky pre služby tepovanie a čistenie AR Cleaning. Pravidlá poskytovania služieb, platby a zodpovednosť.",
    keywords: [
      "obchodné podmienky",
      "VOP",
      "podmienky služieb",
      "AR Cleaning podmienky",
      "pravidlá tepovanie",
      "služby podmienky",
    ],
    path: "/vseobecne-obchodne-podmienky",
  },
} as const;

export type LegalMetadataKey = keyof typeof legalPagesMetadata;

export function getLegalPageMetadata(key: LegalMetadataKey) {
  return legalPagesMetadata[key];
}
