import { setRequestLocale } from "next-intl/server";
import { SiteDocument } from "@/components/layout/site-document";
import { SUPPORTED_LOCALES } from "@/lib/seo/constants";
import { siteMetadata, siteViewport } from "@/lib/seo/site";

export const metadata = siteMetadata;

export const viewport = siteViewport;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
