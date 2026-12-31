import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { archivo, notoKufiArabic } from "@/app/fonts";
import "@/app/globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NetworkStatus } from "@/components/ui/network-status";

interface SiteDocumentProps {
  locale: string;
  children: React.ReactNode;
}

/** The HTML document with the header and footer, shared by the pages and the 404. */
export const SiteDocument = async ({ locale, children }: SiteDocumentProps) => {
  const { errors, cta } = await getMessages({ locale });
  const t = await getTranslations({ locale });

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${archivo.variable} ${notoKufiArabic.variable}`}
    >
      <body className="pb-[4.75rem] md:pb-0">
        <a
          href="#content"
          className="btn btn-primary fixed start-4 top-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          {t("nav.skip")}
        </a>
        <Header />
        <NextIntlClientProvider locale={locale} messages={{ errors, cta }}>
          {children}
        </NextIntlClientProvider>
        <Footer />
        <NetworkStatus
          labels={{
            offlineTitle: t("pwa.offlineTitle"),
            offlineText: t("pwa.offlineText"),
            onlineTitle: t("pwa.onlineTitle"),
          }}
        />
      </body>
    </html>
  );
};
