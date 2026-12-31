import { useLocale, useTranslations } from "next-intl";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/seo/constants";

const LANGUAGES: Record<SupportedLocale, { short: string; name: string }> = {
  fr: { short: "FR", name: "Français" },
  en: { short: "EN", name: "English" },
  ar: { short: "ع", name: "العربية" },
};

/** Plain links: a full navigation resets `lang` and `dir` on the document. */
export const LanguageSwitcher = () => {
  const t = useTranslations("nav");
  const current = useLocale();

  return (
    <nav aria-label={t("language")}>
      <ul className="flex">
        {SUPPORTED_LOCALES.map((code) => (
          <li key={code}>
            <a
              href={`/${code}`}
              hrefLang={code}
              lang={code}
              aria-label={`${LANGUAGES[code].short} – ${LANGUAGES[code].name}`}
              aria-current={code === current ? "true" : undefined}
              className="grid h-11 min-w-11 place-items-center text-sm font-bold text-muted decoration-stripe decoration-[3px] underline-offset-[6px] hover:text-paint aria-[current]:text-navy aria-[current]:underline"
            >
              {LANGUAGES[code].short}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
