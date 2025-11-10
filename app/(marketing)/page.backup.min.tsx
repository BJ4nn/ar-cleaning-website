import MarketingClient from "./components/MarketingClient";
import { getHomePageMetadata } from "@/src/utils/seo";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return getHomePageMetadata();
}

export default function Page() {
  return <MarketingClient />;
}
