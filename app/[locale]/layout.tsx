import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NetworkStatus } from "@/components/ui/network-status";
import {
  SITE_NAME,
  SITE_URL,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "@/lib/seo/constants";
import { archivo, notoKufiArabic } from "../fonts";
import "../globals.css";

/** Shared by every page. Titles, descriptions and previews are set per page. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  applicationName: SITE_NAME,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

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

  if (!SUPPORTED_LOCALES.includes(locale as SupportedLocale)) notFound();

  setRequestLocale(locale);

  const { errors } = await getMessages();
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
        <NextIntlClientProvider messages={{ errors }}>{children}</NextIntlClientProvider>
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
}
