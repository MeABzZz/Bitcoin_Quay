import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactView } from "@/components/views/contact-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("contact", lang);
}

export default async function LangContactPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <ContactView locale={lang} />;
}