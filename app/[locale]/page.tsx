import { setRequestLocale } from "next-intl/server";
import { ActionBar } from "@/components/layout/action-bar";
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

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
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
