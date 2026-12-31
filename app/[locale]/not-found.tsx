import { useLocale, useTranslations } from "next-intl";
import { StatusPage } from "@/components/ui/status-page";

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
