import { useLocale, useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Logo } from "@/components/ui/logo";

export const Header = () => {
  const t = useTranslations("nav");
  const cta = useTranslations("cta");
  const locale = useLocale();
  const home = `/${locale}`;

  const items = [
    { label: t("services"), href: `${home}#services` },
    { label: t("about"), href: `${home}#about` },
    { label: t("gallery"), href: `${home}#gallery` },
    { label: t("faq"), href: `${home}#faq` },
    { label: t("contact"), href: `${home}#contact` },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-wall">
      <div className="page flex h-[--header-height] items-center justify-between gap-4">
        <a href={home} aria-label={t("home")} className="flex min-h-11 shrink-0 items-center">
          <Logo className="h-10 sm:h-12" />
        </a>

        <nav aria-label={t("label")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-2 font-semibold text-ink underline-offset-8 xl:px-3 hover:text-paint hover:underline hover:decoration-stripe hover:decoration-[3px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <LanguageSwitcher />
          <a href={`${home}#request`} className="btn btn-primary hidden min-h-11 whitespace-nowrap sm:inline-flex">
            {cta("request")}
          </a>
          <MobileMenu items={items} openLabel={t("openMenu")} closeLabel={t("closeMenu")} />
        </div>
      </div>
    </header>
  );
};
