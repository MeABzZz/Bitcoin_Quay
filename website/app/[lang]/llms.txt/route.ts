import { notFound } from "next/navigation";

import { isNonDefaultLocale, NON_DEFAULT_LOCALES } from "@/lib/i18n/locales";
import type { NonDefaultLocale } from "@/lib/i18n/locales";
import { buildLlmsTxt } from "@/lib/llms-txt";

export const dynamic = "force-static";

export function generateStaticParams(): { lang: NonDefaultLocale }[] {
  return NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

type RouteProps = {
  params: Promise<{ lang: string }>;
};

export async function GET(
  _request: Request,
  { params }: RouteProps,
): Promise<Response> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) {
    notFound();
  }
  return new Response(buildLlmsTxt(lang), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}