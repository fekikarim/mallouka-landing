import { useTranslations } from "next-intl";
import { Mail, MessageCircle, Navigation, Phone } from "lucide-react";
import { Hours } from "@/components/ui/hours";
import { MapEmbed } from "@/components/ui/map-embed";
import { companyData } from "@/data/company";
import { telHref, whatsappUrl } from "@/lib/contact";

const PLACES = ["shop", "workshop"] as const;

export const Contact = () => {
  const t = useTranslations("contact");
  const cta = useTranslations("cta");

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-b border-line">
      <div className="page">
        <h2 id="contact-title" className="title text-navy">
          {t("title")}
        </h2>

        <div id="maps" className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8 lg:mt-14">
          {PLACES.map((place) => {
            const { address, phone, photo, mapsUrl, embedUrl } = companyData[place];
            const name = t(place);
            return (
              <article key={place} className="overflow-hidden rounded border border-line">
                <MapEmbed
                  photo={photo}
                  photoAlt={t(`${place}Alt`)}
                  embedUrl={embedUrl}
                  title={t("mapTitle", { name })}
                  showLabel={t("showMap")}
                  note={t("mapNote")}
                />
                <div className="p-5 sm:p-6">
                  <h3 className="heading text-navy">{name}</h3>
                  <address className="mt-2 not-italic text-muted">{address}</address>
                  <div className="mt-3 flex flex-wrap gap-x-6">
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                      <Navigation className="h-5 w-5" aria-hidden />
                      {t("directions")}
                      <span className="sr-only">: {name}</span>
                    </a>
                    <a href={telHref(phone)} className="link">
                      <Phone className="h-5 w-5" aria-hidden />
                      <bdi>{phone}</bdi>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
          <div>
            <h3 className="heading text-navy">{t("hours")}</h3>
            <Hours className="mt-4" />
          </div>
          <div className="flex flex-col items-start gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {cta("whatsapp")} <bdi className="whitespace-nowrap">{companyData.whatsapp}</bdi>
            </a>
            <a href={`mailto:${companyData.email}`} className="link break-all">
              <Mail className="h-5 w-5 shrink-0" aria-hidden />
              {companyData.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
