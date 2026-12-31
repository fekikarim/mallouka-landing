import type { Metadata } from "next";

import {
  DEFAULT_LOCALE,
  SITE_URL,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "./constants";
import { buildOgImage, createOpenGraph } from "./open-graph";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Twitter = NonNullable<Metadata["twitter"]>;

export type BuildMetadataOptions = {
  title: string;
  description: string;
  keywords?: string | string[];
  locale?: SupportedLocale;
  path?: string;
  openGraph?: Partial<OpenGraph>;
  twitter?: Partial<Twitter>;
  robots?: Metadata["robots"];
};

export function buildMetadata(options: BuildMetadataOptions): Metadata {
  const {
    title,
    description,
    keywords,
    locale = DEFAULT_LOCALE,
    path = "",
    openGraph,
    twitter,
    robots,
  } = options;

  const canonical = `${SITE_URL}/${locale}${path}`;
  const languages = Object.fromEntries(
    SUPPORTED_LOCALES.map((lang) => [
      lang,
      `${SITE_URL}/${lang}${path}`,
    ])
  ) as Record<SupportedLocale, string>;
  const defaultUrl = `${SITE_URL}/${DEFAULT_LOCALE}${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    },
    alternates: {
      canonical,
      languages: { ...languages, "x-default": defaultUrl },
    },
    openGraph: {
      ...createOpenGraph({ title, description, locale, url: canonical }),
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [buildOgImage()],
      ...twitter,
    },
    robots: robots ?? {
      index: true,
      follow: true,
    },
  };
}
