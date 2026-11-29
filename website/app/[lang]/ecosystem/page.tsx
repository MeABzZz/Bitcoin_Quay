import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EcosystemView } from "@/components/views/ecosystem-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("ecosystem", lang);
}

export default async function LangEcosystemPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <EcosystemView locale={lang} />;
}