import { useTranslations } from "next-intl";

const REASONS = ["warranty", "genuine", "pricing", "support"] as const;

export const WhyChoose = () => {
  const t = useTranslations("whyChoose");

  return (
    <section id="why-choose" aria-labelledby="why-title" className="section">
      <div className="page grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="why-title" className="title text-navy">
          {t("title")}
        </h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {REASONS.map((reason) => (
            <div key={reason}>
              <dt className="heading text-navy">{t(reason)}</dt>
              <dd className="mt-2 text-muted">{t(`${reason}Desc`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
