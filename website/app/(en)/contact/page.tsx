import type { Metadata } from "next";

import { ContactView } from "@/components/views/contact-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("contact", "en");

export default function ContactPage() {
  return <ContactView locale="en" />;
}