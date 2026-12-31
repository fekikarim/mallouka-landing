import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MessageCircle, Phone } from "lucide-react";
import { RetryButton } from "@/components/ui/retry-button";
import { StatusPage } from "@/components/ui/status-page";
import { companyData } from "@/data/company";
import { telHref, whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = { robots: { index: false } };

export default async function OfflinePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("offline");
  const cta = await getTranslations("cta");

  const places = [
    { name: t("parts"), phone: companyData.shop.phone },
    { name: t("workshop"), phone: companyData.workshop.phone },
  ];

  return (
    <StatusPage title={t("title")} description={t("subtitle")}>
      <RetryButton label={t("retry")} />
      <h2 className="heading mt-12 text-navy">{t("emergencyTitle")}</h2>
      <ul className="mt-4 max-w-xl divide-y divide-line border-y border-line">
        {places.map(({ name, phone }) => (
          <li key={name} className="flex flex-wrap items-center justify-between gap-x-6 py-2">
            <span>{name}</span>
            <a href={telHref(phone)} className="link">
              <Phone className="h-5 w-5" aria-hidden />
              <bdi>{phone}</bdi>
            </a>
          </li>
        ))}
        <li className="flex flex-wrap items-center justify-between gap-x-6 py-2">
          <span>{cta("whatsapp")}</span>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="link">
            <MessageCircle className="h-5 w-5" aria-hidden />
            <bdi>{companyData.whatsapp}</bdi>
          </a>
        </li>
      </ul>
    </StatusPage>
  );
}
