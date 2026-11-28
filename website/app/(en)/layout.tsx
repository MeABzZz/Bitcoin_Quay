import type { Metadata } from "next";
import type { ReactNode } from "react";

import { DocumentShell } from "@/components/document-shell";
import { buildRootMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRootMetadata("en");

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}