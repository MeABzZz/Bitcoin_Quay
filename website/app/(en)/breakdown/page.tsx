import type { Metadata } from "next";

import { BreakdownView } from "@/components/views/breakdown-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("breakdown", "en");

export default function BreakdownPage() {
  return <BreakdownView locale="en" />;
}