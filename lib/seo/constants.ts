export const SITE_URL = "https://mallouka-motors.netlify.app";

export const SITE_NAME = "Mallouka Motors";

export const SITE_ALTERNATE_NAME = "Allo Casse Auto";

export const DEFAULT_LOCALE = "fr";

export const SUPPORTED_LOCALES = ["fr", "en", "ar"] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

/** Facebook only accepts locales from its own list, which has no Tunisian variant. */
export const OG_LOCALES: Record<SupportedLocale, string> = {
  fr: "fr_FR",
  en: "en_US",
  ar: "ar_AR",
};
