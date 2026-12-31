import type { MetadataRoute } from "next";
import { SUPPORTED_LOCALES } from "@/lib/seo/constants";
import { languageAlternates, localeUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return SUPPORTED_LOCALES.map((locale) => ({
    url: localeUrl(locale),
    alternates: { languages: languageAlternates() },
  }));
}
