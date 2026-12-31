import { getTranslations, setRequestLocale } from "next-intl/server";
import { ActionBar } from "@/components/layout/action-bar";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { businessSchema } from "@/lib/seo/schema";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { FAQ } from "@/sections/faq";
import { Gallery } from "@/sections/gallery";
import { Hero } from "@/sections/hero";
import { Process } from "@/sections/process";
import { Request } from "@/sections/request";
import { Services } from "@/sections/services";
import { Team } from "@/sections/team";
import { Testimonials } from "@/sections/testimonials";
import { WhyChoose } from "@/sections/why-choose";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("metadata");

  return (
    <>
      <JsonLd data={businessSchema(locale, t("description"))} />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <Request />
        <Services />
        <Process />
        <WhyChoose />
        <About />
        <Gallery />
        <Testimonials />
        <Team />
        <FAQ />
        <Contact />
      </main>
      <ActionBar />
    </>
  );
}
