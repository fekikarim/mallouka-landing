import type { Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { NetworkStatus } from "@/components/ui/network-status";
import { companyData } from "@/data/company";
import {
  OG_IMAGE_PATH,
  SITE_ALTERNATE_NAME,
  SITE_NAME,
  SITE_URL,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "@/lib/seo/constants";
import { buildMetadata } from "@/lib/seo/metadata";
import { archivo, notoKufiArabic } from "../fonts";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildMetadata({
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    locale: locale as SupportedLocale,
  });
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
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            name: SITE_NAME,
            alternateName: SITE_ALTERNATE_NAME,
            description: t("metadata.description"),
            url: SITE_URL,
            image: `${SITE_URL}${OG_IMAGE_PATH}`,
            telephone: companyData.phone,
            email: companyData.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rue Ibn El Jazzar, Bhar Lazreg",
              addressLocality: "La Marsa",
              postalCode: "2046",
              addressCountry: "TN",
            },
            openingHours: ["Mo-Fr 08:30-17:30", "Sa 08:30-15:30"],
            sameAs: Object.values(companyData.socialMedia),
          }}
        />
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
