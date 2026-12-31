import { useTranslations } from "next-intl";

const STEPS = [1, 2, 3, 4];

export const Process = () => {
  const t = useTranslations("process");
  const cta = useTranslations("cta");

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section on-paint bg-navy text-white"
    >
      <div className="page">
        <h2 id="process-title" className="title max-w-3xl">
          {t("title")}
        </h2>

        <div className="relative mt-12 lg:mt-16">
          <div aria-hidden className="route-line absolute inset-x-0 top-0 hidden h-1 bg-stripe lg:block" />
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li
                key={step}
                className="border-t-4 border-stripe py-6 lg:border-transparent lg:pt-8"
              >
                <span aria-hidden className="title block tabular-nums">
                  {step}
                </span>
                <h3 className="heading mt-3">{t(`step${step}`)}</h3>
                <p className="mt-2 text-on-paint">{t(`step${step}Desc`)}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col gap-6 rounded bg-paint p-6 sm:p-8 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="heading">{t("customRequest")}</h3>
            <p className="mt-2 max-w-2xl text-on-paint">{t("customRequestDesc")}</p>
          </div>
          <a href="#request" className="btn btn-light shrink-0 px-7 sm:self-start lg:self-auto">
            {cta("request")}
          </a>
        </div>
      </div>
    </section>
  );
};
