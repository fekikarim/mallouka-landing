import { getTranslations, setRequestLocale } from "next-intl/server";
import { ActionBar } from "@/components/layout/action-bar";
import { CallButton } from "@/components/ui/call-button";
import { OfflineScreen } from "@/components/ui/offline-screen";
import { WaysOut } from "@/components/ui/ways-out";
import { companyData } from "@/data/company";
import { teamData } from "@/data/team";
import { isolateLtr, localPhone, telHref } from "@/lib/contact";
import { SITE_NAME } from "@/lib/seo/constants";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "offline" });

  return buildMetadata({
    locale,
    path: "/offline",
    title: `${t("title")} | ${SITE_NAME}`,
    description: t("subtitle"),
    index: false,
  });
}

/** The service worker shows this page when an address cannot be reached. */
export default async function OfflinePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("offline");
  const cta = await getTranslations("cta");

  return (
    <>
      <OfflineScreen
        home={`/${locale}`}
        labels={{
          title: t("heading"),
          description: t("description"),
          retry: t("retry"),
          checking: t("checking"),
          failed: t("failed"),
          online: t("online"),
        }}
        callButton={
          <CallButton
            label={cta("callNumber", { phone: isolateLtr(localPhone(companyData.phone)) })}
          />
        }
      >
        <WaysOut
          title={t("waysOut")}
          links={[
            ...teamData.map(({ name, phone }) => ({
              href: telHref(phone),
              label: t("callName", { name }),
              text: isolateLtr(localPhone(phone)),
            })),
            { href: `/${locale}`, label: t("savedHome.label"), text: t("savedHome.text") },
          ]}
        />
      </OfflineScreen>
      <ActionBar />
    </>
  );
}
