"use client";

import { useTranslations } from "next-intl";
import { RefreshCw } from "lucide-react";
import { StatusPage } from "@/components/ui/status-page";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("errors");

  return (
    <StatusPage title={t("title")} description={t("description")}>
      <button type="button" onClick={reset} className="btn btn-primary">
        <RefreshCw className="h-5 w-5" aria-hidden />
        {t("retry")}
      </button>
    </StatusPage>
  );
}
