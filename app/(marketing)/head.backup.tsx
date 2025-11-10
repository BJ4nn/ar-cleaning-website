import { homeStructuredData } from "@/src/utils/seo";

export default function MarketingHead() {
  return (
    <>
      {homeStructuredData.map((schema, index) => (
        <script
          key={`home-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
