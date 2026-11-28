import { renderLocalizedOgImage } from "@/lib/og-image";
import type { NonDefaultLocale } from "@/lib/i18n/locales";
import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n/locales";
import { notFound } from "next/navigation";

export const alt = "Bitcoin Quay";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams(): { lang: NonDefaultLocale }[] {
  return NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

type OgProps = {
  params: Promise<{ lang: string }>;
};

export default async function OpenGraphImage({ params }: OgProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }
  return renderLocalizedOgImage(lang);
}