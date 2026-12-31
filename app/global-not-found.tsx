import { getLocale, getTranslations } from "next-intl/server";
import { ActionBar } from "@/components/layout/action-bar";
import { SiteDocument } from "@/components/layout/site-document";
import { BrakeDisc } from "@/components/ui/brake-disc";
import { CallButton } from "@/components/ui/call-button";
import { StatusPage } from "@/components/ui/status-page";
import { WaysOut } from "@/components/ui/ways-out";
import { companyData } from "@/data/company";
import { isolateLtr, localPhone } from "@/lib/contact";
import { SITE_NAME } from "@/lib/seo/constants";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteMetadata, siteViewport } from "@/lib/seo/site";

export const viewport = siteViewport;

/** A missing address has no URL of its own to share, so previews point to the home page. */
export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });

  const metadata = await buildMetadata({
    locale,
    title: `${t("title")} | ${SITE_NAME}`,
    description: t("description"),
    index: false,
  });

  return { ...siteMetadata, ...metadata };
}

const WAYS_OUT = ["request", "services", "gallery", "contact"] as const;

const Four = () => (
  <svg viewBox="0 0 325 400" className="block w-full fill-navy" aria-hidden>
    <path
      fillRule="evenodd"
      d="M160 0H282V232H325V318H282V400H180V318H0V228ZM180 104L96 232H180Z"
    />
  </svg>
);

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("notFound");
  const cta = await getTranslations("cta");

  return (
    <SiteDocument locale={locale}>
      <StatusPage
        title={t("heading")}
        description={t("description")}
        actions={
          <>
            <a href={`/${locale}`} className="btn btn-primary px-7 text-lg">
              {t("backHome")}
            </a>
            <CallButton
              label={cta("callNumber", { phone: isolateLtr(localPhone(companyData.phone)) })}
            />
          </>
        }
        art={
          <div className="number-404" dir="ltr">
            <Four />
            <BrakeDisc label={t("spin")} />
            <Four />
          </div>
        }
      >
        <WaysOut
          title={t("waysOut")}
          links={WAYS_OUT.map((key) => ({
            href: `/${locale}#${key}`,
            label: t(`links.${key}.label`),
            text: t(`links.${key}.text`),
          }))}
        />
      </StatusPage>
      <ActionBar />
    </SiteDocument>
  );
}
