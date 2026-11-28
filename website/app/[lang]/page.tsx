import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HomeView } from "@/components/views/home-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }
  return buildPageMetadata("home", lang);
}

export default async function LangHomePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }
  return <HomeView locale={lang} />;
}