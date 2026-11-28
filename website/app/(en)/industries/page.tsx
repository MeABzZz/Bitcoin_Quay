import type { Metadata } from "next";

import { IndustriesView } from "@/components/views/industries-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("industries", "en");

export default function IndustriesPage() {
  return <IndustriesView locale="en" />;
}