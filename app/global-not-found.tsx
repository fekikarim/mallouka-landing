import { ArrowRight, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ActionBar } from "@/components/layout/action-bar";
import { SiteDocument } from "@/components/layout/site-document";
import { BrakeDisc } from "@/components/ui/brake-disc";
import { companyData } from "@/data/company";
import { isolateLtr, localPhone, telHref } from "@/lib/contact";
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
      <main id="content" tabIndex={-1} className="lost outline-none">
        <div className="page lost-wall">
          <div className="pt-10 sm:pt-14 lg:pb-20 lg:pt-16">
            <h1 className="display text-navy">{t("heading")}</h1>
            <p className="lead mt-5 max-w-md text-muted">{t("description")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`/${locale}`} className="btn btn-primary px-7 text-lg">
                {t("backHome")}
              </a>
              <a
                href={telHref(companyData.phone)}
                className="btn btn-outline hidden px-6 text-lg md:inline-flex"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {cta("callNumber", { phone: isolateLtr(localPhone(companyData.phone)) })}
              </a>
            </div>
          </div>

          <div className="lost-number" dir="ltr">
            <Four />
            <BrakeDisc label={t("spin")} />
            <Four />
          </div>
        </div>

        <div className="on-paint bg-paint text-white">
          <div className="stripe stripe-paint" aria-hidden />
          <nav aria-labelledby="ways-out" className="page pb-12 pt-10 lg:pb-14 lg:pt-12">
            <h2 id="ways-out" className="heading">
              {t("waysOut")}
            </h2>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {WAYS_OUT.map((key) => (
                <li key={key}>
                  <a href={`/${locale}#${key}`} className="way-out">
                    <span>
                      <span className="block font-bold">{t(`links.${key}.label`)}</span>
                      <span className="mt-0.5 block text-on-paint">{t(`links.${key}.text`)}</span>
                    </span>
                    <ArrowRight className="way-out-arrow h-5 w-5 shrink-0" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <ActionBar />
    </SiteDocument>
  );
}
