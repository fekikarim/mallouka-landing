import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

const FEATURED = 4;
const OTHERS = [1, 2, 3, 5, 6];

export const Testimonials = () => {
  const t = useTranslations("testimonials");

  const caption = (id: number) => (
    <>
      <span className="block font-bold">{t(`testimonialItems.item${id}Name`)}</span>
      {t(`testimonialItems.item${id}Location`)}
    </>
  );

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="page">
        <h2 id="testimonials-title" className="title max-w-3xl text-navy">
          {t("title")}
        </h2>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <figure className="flex flex-col justify-between gap-8 rounded border-t-[length:var(--stripe-height)] border-stripe bg-paint p-6 text-white sm:p-8">
            <blockquote className="heading font-semibold leading-snug">
              {t(`testimonialItems.item${FEATURED}Text`)}
            </blockquote>
            <figcaption className="text-on-paint">{caption(FEATURED)}</figcaption>
          </figure>

          <div className="grid gap-x-10 sm:grid-cols-2">
            {OTHERS.map((id, index) => (
              <figure
                key={id}
                className={cn("border-t border-line py-6", index === 0 && "sm:col-span-2")}
              >
                <blockquote>{t(`testimonialItems.item${id}Text`)}</blockquote>
                <figcaption className="mt-3 text-sm text-muted">{caption(id)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
