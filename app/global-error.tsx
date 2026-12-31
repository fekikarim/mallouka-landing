"use client";

import { usePathname } from "next/navigation";
import { archivo, notoKufiArabic } from "./fonts";
import "./globals.css";
import { ErrorScreen } from "@/components/ui/error-screen";
import { Logo } from "@/components/ui/logo";
import { DEFAULT_LOCALE, SITE_NAME, SUPPORTED_LOCALES } from "@/lib/seo/constants";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const TEXT = { fr: fr.errors, en: en.errors, ar: ar.errors };

/** Last resort, when the header, footer or document itself fails. */
export default function GlobalError() {
  const firstFolder = usePathname()?.split("/")[1];
  const locale = SUPPORTED_LOCALES.find((supported) => supported === firstFolder) ?? DEFAULT_LOCALE;

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${archivo.variable} ${notoKufiArabic.variable}`}
    >
      <body>
        <title>{`${TEXT[locale].title} | ${SITE_NAME}`}</title>
        <header className="border-b border-line">
          <div className="page flex h-[--header-height] items-center">
            <Logo className="h-10 sm:h-12" />
          </div>
        </header>
        <ErrorScreen locale={locale} text={TEXT[locale]} onRetry={() => window.location.reload()} />
      </body>
    </html>
  );
}
