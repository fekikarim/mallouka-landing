import { useMessages, useTranslations } from "next-intl";
import { RequestForm } from "@/components/ui/request-form";
import { brandsData } from "@/data/brands";
import { isolateLtr } from "@/lib/contact";

const NEEDS = ["engine", "gearbox", "part", "workshop"] as const;

export const Request = () => {
  const t = useTranslations("request");
  const messages = useMessages() as { request: Record<string, string> };
  const { brandLine, modelLine, needLine } = messages.request;

  return (
    <section id="request" aria-labelledby="request-title" className="section bg-plaster">
      <div className="page">
        <h2 id="request-title" className="title text-navy">
          {t("title")}
        </h2>
        <p className="lead mb-10 mt-4 max-w-2xl text-muted">{t("lead")}</p>
        <RequestForm
          brands={brandsData.map(({ name, logo }) => ({ name, logo }))}
          needs={NEEDS.map((need) => t(`needs.${need}`))}
          labels={{
            brand: t("brand"),
            otherBrand: t("otherBrand"),
            model: t("model"),
            modelPlaceholder: isolateLtr(t("modelPlaceholder")),
            need: t("need"),
            preview: t("preview"),
            greeting: t("greeting"),
            brandLine,
            modelLine,
            needLine,
            send: t("send"),
            note: t("note"),
          }}
        />
      </div>
    </section>
  );
};
