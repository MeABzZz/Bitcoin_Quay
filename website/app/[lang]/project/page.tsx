import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectView } from "@/components/views/project-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("project", lang);
}

export default async function LangProjectPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <ProjectView locale={lang} />;
}