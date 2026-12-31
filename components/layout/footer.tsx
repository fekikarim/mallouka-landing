import { useLocale, useTranslations } from "next-intl";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Hours } from "@/components/ui/hours";
import { Logo } from "@/components/ui/logo";
import { TikTokIcon } from "@/components/ui/tiktok-icon";
import { companyData } from "@/data/company";
import { telHref } from "@/lib/contact";

const socialLinks = [
  { icon: Facebook, href: companyData.socialMedia.facebook, label: "Facebook" },
  { icon: Instagram, href: companyData.socialMedia.instagram, label: "Instagram" },
  { icon: TikTokIcon, href: companyData.socialMedia.tiktok, label: "TikTok" },
  { icon: Linkedin, href: companyData.socialMedia.linkedin, label: "LinkedIn" },
];

export const Footer = () => {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const contact = useTranslations("contact");
  const home = `/${useLocale()}`;

  const links = [
    { label: nav("brands"), href: `${home}#request` },
    { label: nav("services"), href: `${home}#services` },
    { label: nav("about"), href: `${home}#about` },
    { label: nav("gallery"), href: `${home}#gallery` },
    { label: nav("contact"), href: `${home}#contact` },
  ];

  return (
    <footer>
      <div className="page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr] lg:py-20">
        <div>
          <Logo className="h-16" />
          <p className="mt-4 max-w-xs text-muted">{t("aboutText")}</p>
          <ul aria-label={t("followUs")} className="-ms-2.5 mt-4 flex gap-1">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded text-navy hover:bg-plaster hover:text-stripe active:bg-line"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-navy">{t("links")}</h2>
          <ul className="mt-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 min-w-11 items-center text-muted underline-offset-4 hover:text-paint hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-navy">{t("contact")}</h2>
          <p className="mt-2">
            <a href={telHref(companyData.phone)} className="link" dir="ltr">
              {companyData.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${companyData.email}`} className="link break-all">
              {companyData.email}
            </a>
          </p>
          <address className="mt-2 not-italic text-muted">{companyData.shop.address}</address>
        </div>

        <div>
          <h2 className="font-bold text-navy">{contact("hours")}</h2>
          <Hours className="mt-4" />
        </div>
      </div>

      <div className="stripe" aria-hidden />
      <div className="on-paint bg-paint text-white">
        <div className="page flex flex-col gap-x-8 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyData.name}, {companyData.formerName}. {t("rights")}
          </p>
          <p>
            {t("developedBy")}{" "}
            <a
              href={companyData.developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:no-underline"
            >
              {companyData.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
