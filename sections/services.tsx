import Image from "next/image";
import { useTranslations } from "next-intl";

const SHOP_ITEMS = [1, 2, 3];
const WORKSHOP_ITEMS = [4, 5, 6, 7, 8, 9, 10];

export const Services = () => {
  const t = useTranslations("services");

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="page">
        <h2 id="services-title" className="title max-w-3xl text-navy">
          {t("title")}
        </h2>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <Image
            src="/assets/company/exterior_engines_store_board.webp"
            alt={t("shopAlt")}
            width={1600}
            height={1200}
            sizes="(min-width: 1240px) 690px, (min-width: 1024px) 55vw, 100vw"
            className="h-auto w-full rounded"
          />
          <div className="self-center">
            <h3 className="heading text-paint">{t("shopTitle")}</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {SHOP_ITEMS.map((id) => (
                <div key={id} className="py-5">
                  <dt className="heading text-navy">{t(`item${id}`)}</dt>
                  <dd className="mt-1 text-muted">{t(`item${id}Desc`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div id="workshop" className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <Image
            src="/assets/company/inside-image.webp"
            alt={t("workshopAlt")}
            width={1200}
            height={1600}
            sizes="(min-width: 1240px) 490px, (min-width: 1024px) 38vw, 100vw"
            className="aspect-[4/3] h-auto w-full rounded object-cover lg:col-start-2 lg:aspect-[4/5]"
          />
          <div className="self-center lg:col-start-1 lg:row-start-1">
            <h3 className="heading text-paint">{t("workshopTitle")}</h3>
            <p className="lead mt-3 max-w-xl text-muted">{t("workshopText")}</p>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {WORKSHOP_ITEMS.map((id) => (
                <div key={id}>
                  <dt className="text-lg font-bold text-navy">{t(`item${id}`)}</dt>
                  <dd className="mt-0.5 text-muted">{t(`item${id}Desc`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
