import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  DEFAULT_LOCALE,
  OG_LOCALES,
  SITE_NAME,
  SITE_URL,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "./constants";

type PageMetadata = {
  locale: string;
  title: string;
  description: string;
  /** Path after the locale, such as "/offline". Leave it out for the home page. */
  path?: string;
  keywords?: string;
  /** False keeps the page out of search results. It can still be shared. */
  index?: boolean;
};

export const localeUrl = (locale: string, path = "") => `${SITE_URL}/${locale}${path}`;

export const shareImageUrl = (locale: string) => `${SITE_URL}/og/${locale}.jpg`;

/** The same page in every language, with French for visitors who match none. */
export const languageAlternates = (path = "") => ({
  ...Object.fromEntries(SUPPORTED_LOCALES.map((locale) => [locale, localeUrl(locale, path)])),
  "x-default": localeUrl(DEFAULT_LOCALE, path),
});

/**
 * Search, Open Graph and Twitter metadata for one page. Next.js replaces the
 * nested objects instead of merging them, so each page has to send the full set.
 */
export async function buildMetadata({
  locale: requestedLocale,
  title,
  description,
  path,
  keywords,
  index = true,
}: PageMetadata): Promise<Metadata> {
  const locale =
    SUPPORTED_LOCALES.find((supported) => supported === requestedLocale) ?? DEFAULT_LOCALE;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const url = localeUrl(locale, path);
  const image = {
    url: shareImageUrl(locale),
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: t("imageAlt"),
  };

  return {
    title,
    description,
    keywords,
    alternates: index ? { canonical: url, languages: languageAlternates(path) } : undefined,
    robots: index
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: OG_LOCALES[locale],
      alternateLocale: SUPPORTED_LOCALES.filter((other) => other !== locale).map(
        (other: SupportedLocale) => OG_LOCALES[other]
      ),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
