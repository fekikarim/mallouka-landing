import { useLocale, useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { StatusPage } from "@/components/ui/status-page";
import { SITE_NAME } from "@/lib/seo/constants";
import { buildMetadata } from "@/lib/seo/metadata";

/** A missing address has no URL of its own to share, so previews point to the home page. */
export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });

  return buildMetadata({
    locale,
    title: `${t("title")} | ${SITE_NAME}`,
    description: t("description"),
    index: false,
  });
}

export default function NotFound() {
  const t = useTranslations("notFound");
  const locale = useLocale();

  return (
    <StatusPage title={t("title")} description={t("description")}>
      <a href={`/${locale}`} className="btn btn-primary">
        {t("backHome")}
      </a>
    </StatusPage>
  );
}
