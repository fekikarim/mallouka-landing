import Image from "next/image";
import { useTranslations } from "next-intl";
import { MessageCircle, Phone } from "lucide-react";
import { teamData } from "@/data/team";
import { telHref, whatsappUrl } from "@/lib/contact";

export const Team = () => {
  const t = useTranslations("team");
  const cta = useTranslations("cta");

  return (
    <section id="team" aria-labelledby="team-title" className="section border-t border-line">
      <div className="page">
        <h2 id="team-title" className="title text-navy">
          {t("title")}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8 lg:mt-14 lg:gap-16">
          {teamData.map((member) => (
            <li key={member.id} className="grid gap-5 sm:grid-cols-[11rem_1fr] md:grid-cols-1 lg:grid-cols-[13rem_1fr] lg:gap-8">
              <Image
                src={member.image}
                alt={t("portraitAlt", { name: member.name })}
                width={864}
                height={1237}
                sizes="(min-width: 1024px) 208px, (min-width: 768px) 45vw, (min-width: 640px) 176px, 100vw"
                className="aspect-square w-full rounded object-cover object-top sm:aspect-[4/5]"
              />
              <div className="self-end">
                <h3 className="heading text-navy">{member.name}</h3>
                <p className="text-muted">{t(`roles.${member.role}`)}</p>
                <p className="mt-3 text-lg font-bold tabular-nums">
                  <bdi>{member.phone}</bdi>
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={telHref(member.phone)}
                    aria-label={`${cta("call")} ${member.name}`}
                    className="btn btn-outline"
                  >
                    <Phone className="h-5 w-5" aria-hidden />
                    {cta("call")}
                  </a>
                  <a
                    href={whatsappUrl(member.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${cta("whatsapp")} ${member.name}`}
                    className="btn btn-outline"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden />
                    {cta("whatsapp")}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
