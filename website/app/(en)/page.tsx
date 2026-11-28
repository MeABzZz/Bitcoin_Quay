import type { Metadata } from "next";

import { HomeView } from "@/components/views/home-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("home", "en");

export default function HomePage() {
  return <HomeView locale="en" />;
}