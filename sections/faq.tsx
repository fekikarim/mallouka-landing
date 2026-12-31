import { useTranslations } from "next-intl";
import { ChevronDown, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { whatsappUrl } from "@/lib/contact";

const QUESTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

export const FAQ = () => {
  const t = useTranslations("faq");
  const cta = useTranslations("cta");

  const items = QUESTIONS.map((id) => ({
    id,
    question: t(`faqItems.q${id}`),
    answer: t(`faqItems.a${id}`),
  }));

  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-plaster">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      <div className="page grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div>
          <h2 id="faq-title" className="title text-navy">
            {t("title")}
          </h2>
          <p className="lead mt-4 text-muted">{t("lead")}</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-6"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {cta("whatsapp")}
          </a>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {items.map(({ id, question, answer }) => (
            <details key={id}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold text-navy hover:text-paint active:text-stripe">
                <h3>{question}</h3>
                <ChevronDown className="faq-chevron h-6 w-6 shrink-0" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
