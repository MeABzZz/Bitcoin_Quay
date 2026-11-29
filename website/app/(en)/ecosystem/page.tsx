import type { Metadata } from "next";

import { EcosystemView } from "@/components/views/ecosystem-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("ecosystem", "en");

export default function EcosystemPage() {
  return <EcosystemView locale="en" />;
}