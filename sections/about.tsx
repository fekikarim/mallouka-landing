import Image from "next/image";
import { useTranslations } from "next-intl";

const ERAS = [1, 2, 3];
const PRINCIPLES = ["mission", "vision", "values"] as const;

export const About = () => {
  const t = useTranslations("about");
  const timeline = useTranslations("timeline");

  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="page">
        <div className="grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <figure className="order-last lg:order-first">
            <Image
              src="/assets/company/exterior_engines_store_title.webp"
              alt={t("signAlt")}
              width={1200}
              height={1600}
              sizes="(min-width: 1240px) 390px, (min-width: 1024px) 31vw, 100vw"
              className="aspect-[4/3] w-full rounded object-cover object-[50%_35%] lg:aspect-[3/4]"
            />
            <figcaption className="mt-2 text-sm text-muted">{t("signCaption")}</figcaption>
          </figure>

          <div>
            <h2 id="about-title" className="title text-navy">
              {t("title")}
            </h2>
            <p className="lead mt-5 max-w-2xl text-muted">{t("description")}</p>
            <ol className="mt-10 border-b border-line">
              {ERAS.map((era) => (
                <li
                  key={era}
                  className="grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[6rem_1fr]"
                >
                  <span className="heading tabular-nums text-stripe">
                    {timeline(`item${era}Year`)}
                  </span>
                  <div>
                    <h3 className="heading text-navy">{timeline(`item${era}Title`)}</h3>
                    <p className="mt-1 text-muted">{timeline(`item${era}Desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <dl className="mt-14 grid gap-8 md:grid-cols-3 md:gap-12">
          {PRINCIPLES.map((key) => (
            <div key={key}>
              <dt className="font-bold text-navy">{t(key)}</dt>
              <dd className="mt-1 text-muted">{t(`${key}Text`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
