"use client";

import { startTransition } from "react";
import { useLocale, useMessages } from "next-intl";
import { useRouter } from "next/navigation";
import { ActionBar } from "@/components/layout/action-bar";
import { ErrorScreen } from "@/components/ui/error-screen";
import type { SupportedLocale } from "@/lib/seo/constants";
import type messages from "@/messages/fr.json";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const locale = useLocale() as SupportedLocale;
  const { errors } = useMessages() as Pick<typeof messages, "errors">;
  const router = useRouter();

  // reset() alone renders the same data again, so it cannot clear a server error.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <>
      <ErrorScreen locale={locale} text={errors} onRetry={retry} />
      <ActionBar />
    </>
  );
}
