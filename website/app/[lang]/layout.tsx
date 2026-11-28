import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { DocumentShell } from "@/components/document-shell";
import type { NonDefaultLocale } from "@/lib/i18n/locales";
import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n/locales";
import { buildRootMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams(): { lang: NonDefaultLocale }[] {
  return NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

type LangLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }
  return buildRootMetadata(lang);
}

export default async function LangRootLayout({
  children,
  params,
}: LangLayoutProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }

  return <DocumentShell locale={lang}>{children}</DocumentShell>;
}