import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IndustriesView } from "@/components/views/industries-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("industries", lang);
}

export default async function LangIndustriesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <IndustriesView locale={lang} />;
}