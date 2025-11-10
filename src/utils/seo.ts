import type { Metadata } from "next";

export const SITE_URL = "https://arcleaning.sk";
export const SITE_NAME = "AR Cleaning";

const HOME_TITLE = "AR Cleaning - Profesionálne tepovanie sedačiek, matracov a kobercov | Bratislava";
const HOME_DESCRIPTION =
  "✅ Tepovanie sedačiek od 25€ ✅ Matraca od 20€ ✅ Koberce od 4€/m² ✅ Termín už zajtra ✅ Bratislava a okolie ✅ 5 rokov skúseností ✅ Garancia spokojnosti";
const HOME_KEYWORDS = [
  "tepovanie sedačiek",
  "čistenie matracov",
  "tepovanie kobercov",
  "Bratislava",
  "čistenie nábytku",
  "hlbkové čistenie",
  "antibakteriálne čistenie",
  "profesionálne tepovanie",
];
const HOME_OG_DESCRIPTION =
  "Tepovanie sedačiek od 25€, matraca od 20€, koberce od 4€/m². Termín už zajtra v Bratislave. 5 rokov skúseností, garancia spokojnosti.";
const HOME_TWITTER_DESCRIPTION =
  "Tepovanie sedačiek od 25€, termín už zajtra. Bratislava a okolie. Garancia spokojnosti.";
const LOGO_IMAGE = `${SITE_URL}/logo.png`;
const MARKET_GEO = {
  latitude: "48.1486",
  longitude: "17.1077",
};

export function getHomePageMetadata(): Metadata {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    keywords: HOME_KEYWORDS,
    alternates: {
      canonical: SITE_URL,
    },
    robots: {
      index: true,
      follow: true,
    },
    authors: [{ name: SITE_NAME }],
    openGraph: {
      title: HOME_TITLE,
      description: HOME_OG_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: "sk_SK",
      type: "website",
      images: [
        {
          url: LOGO_IMAGE,
          alt: "AR Cleaning logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "AR Cleaning - Profesionálne tepovanie Bratislava",
      description: HOME_TWITTER_DESCRIPTION,
      images: [LOGO_IMAGE],
    },
    other: {
      "geo.region": "SK-BL",
      "geo.placename": "Bratislava",
      "geo.position": `${MARKET_GEO.latitude};${MARKET_GEO.longitude}`,
      ICBM: `${MARKET_GEO.latitude}, ${MARKET_GEO.longitude}`,
    },
  };
}

export const homeStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    description:
      "Profesionálne tepovanie sedačiek, matracov a kobercov v Bratislave a okolí",
    url: SITE_URL,
    telephone: "+421944019954",
    email: "arcleaningba@gmail.com",
    priceRange: "€€",
    paymentAccepted: "Cash, Bank Transfer",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bratislava",
      addressRegion: "Bratislavský kraj",
      addressCountry: "SK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: MARKET_GEO.latitude,
      longitude: MARKET_GEO.longitude,
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: MARKET_GEO.latitude,
        longitude: MARKET_GEO.longitude,
      },
      geoRadius: "50000",
    },
    serviceType: [
      "Tepovanie sedačiek",
      "Čistenie matracov",
      "Tepovanie kobercov",
      "Hlbkové čistenie nábytku",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Služby tepovanie",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tepovanie sedačky",
            description: "Profesionálne tepovanie sedačiek všetkých typov",
          },
          price: "25",
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tepovanie matraca",
            description: "Hlbkové čistenie matracov s antibakteriálnou dezinfekciou",
          },
          price: "20",
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tepovanie koberca",
            description: "Tepovanie kobercov podľa plochy",
          },
          price: "4",
          priceCurrency: "EUR",
          unitText: "per square meter",
        },
      ],
    },
    openingHours: "Mo-Su 08:00-20:00",
    image: LOGO_IMAGE,
    logo: LOGO_IMAGE,
    sameAs: [],
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_IMAGE,
    description: "Profesionálne tepovanie a čistenie nábytku v Bratislave",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bratislava",
      addressCountry: "SK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+421944019954",
      contactType: "customer service",
      email: "arcleaningba@gmail.com",
      availableLanguage: "Slovak",
    },
  },
] as const;

type LegalMetadataOptions = {
  title: string;
  description: string;
  keywords: readonly string[];
  path: string;
  index?: boolean;
};

export function createLegalMetadata({
  title,
  description,
  keywords,
  path,
  index = true,
}: LegalMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} - ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: [...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "sk_SK",
      type: "article",
    },
    robots: index
      ? undefined
      : {
        index: false,
        follow: true,
      },
  };
}
