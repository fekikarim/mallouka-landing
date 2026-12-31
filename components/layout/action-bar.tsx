import { useTranslations } from "next-intl";
import { MessageCircle, Phone } from "lucide-react";
import { companyData } from "@/data/company";
import { telHref, whatsappUrl } from "@/lib/contact";

/** Small screens only. The body reserves its height, so it never hides content. */
export const ActionBar = () => {
  const t = useTranslations("cta");

  return (
    <nav
      aria-label={t("quick")}
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line bg-wall px-[--space-gutter] pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden"
    >
      <a href={telHref(companyData.phone)} className="btn btn-outline px-3">
        <Phone className="h-5 w-5" aria-hidden />
        {t("call")}
      </a>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-3">
        <MessageCircle className="h-5 w-5" aria-hidden />
        {t("whatsapp")}
      </a>
    </nav>
  );
};
