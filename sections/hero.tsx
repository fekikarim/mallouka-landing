import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Phone } from "lucide-react";
import { brandsData } from "@/data/brands";
import { companyData } from "@/data/company";
import { isolateLtr, localPhone, telHref } from "@/lib/contact";

const STATS = ["years", "engines", "customers", "countries"] as const;

export const Hero = () => {
  const t = useTranslations("hero");
  const cta = useTranslations("cta");
  const stats = useTranslations("stats");
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale === "ar" ? "ar-TN" : locale);

  return (
    <section id="hero" aria-labelledby="hero-title" className="hero-grid">
      <div className="hero-copy flex flex-col justify-center pb-10 pt-10 sm:pt-14 lg:min-h-[31rem] lg:py-20 lg:pe-14">
        <h1 id="hero-title" className="display text-navy">
          {t("title")}
        </h1>
        <p className="lead mt-6 max-w-xl text-muted">{t("lead", { brands: brandsData.length })}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href="#request" className="btn btn-primary px-7 text-lg">
            {cta("request")}
          </a>
          <a href={telHref(companyData.phone)} className="btn btn-outline hidden px-6 text-lg md:inline-flex">
            <Phone className="h-5 w-5" aria-hidden />
            {cta("callNumber", { phone: isolateLtr(localPhone(companyData.phone)) })}
          </a>
        </div>
      </div>

      <figure className="hero-photo relative aspect-[4/5] overflow-hidden rounded bg-line sm:aspect-[4/3] lg:my-10 lg:aspect-auto">
        <Image
          src="/assets/company/interior_engines_store.webp"
          alt={t("photoAlt")}
          fill
          priority
          fetchPriority="high"
          quality={60}
          sizes="(min-width: 1240px) 560px, (min-width: 1024px) 72vw, 92vw"
          className="object-cover"
        />
        <figcaption className="absolute bottom-0 start-0 bg-wall px-3 py-2 text-sm font-semibold">
          {t("photoCaption")}
        </figcaption>
      </figure>

      <div className="hero-base bg-paint" aria-hidden>
        <div className="stripe stripe-paint" />
      </div>

      <div className="hero-facts on-paint pb-10 pt-10 text-white lg:pb-16 lg:pe-14 lg:pt-16">
        <h2 className="sr-only">{stats("title")}</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:justify-between lg:grid xl:flex">
          {STATS.map((key) => (
            <div key={key} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 leading-snug text-on-paint">{stats(key)}</dt>
              <dd className="title tabular-nums">
                <bdi>{number.format(companyData.stats[key])}+</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
