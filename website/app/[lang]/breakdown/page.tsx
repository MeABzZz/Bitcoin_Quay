import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreakdownView } from "@/components/views/breakdown-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("breakdown", lang);
}

export default async function LangBreakdownPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <BreakdownView locale={lang} />;
}