"use client";

import { RefreshCw } from "lucide-react";
import { CallButton } from "@/components/ui/call-button";
import { RevCounter } from "@/components/ui/rev-counter";
import { StatusPage } from "@/components/ui/status-page";
import { WaysOut } from "@/components/ui/ways-out";
import { companyData } from "@/data/company";
import { isolateLtr, localPhone, telHref, whatsappUrl } from "@/lib/contact";
import type { SupportedLocale } from "@/lib/seo/constants";
import type messages from "@/messages/fr.json";

interface ErrorScreenProps {
  locale: SupportedLocale;
  text: (typeof messages)["errors"];
  onRetry: () => void;
}

export const ErrorScreen = ({ locale, text, onRetry }: ErrorScreenProps) => (
  <StatusPage
    title={text.title}
    description={text.description}
    art={<RevCounter label={text.rev} />}
    actions={
      <>
        <button type="button" onClick={onRetry} className="btn btn-primary px-7 text-lg">
          <RefreshCw className="h-5 w-5" aria-hidden />
          {text.retry}
        </button>
        <CallButton label={isolateLtr(localPhone(companyData.phone))} />
      </>
    }
  >
    <WaysOut
      title={text.waysOut}
      links={[
        { href: `/${locale}`, ...text.links.home },
        {
          href: telHref(companyData.phone),
          label: text.links.call.label,
          text: isolateLtr(localPhone(companyData.phone)),
        },
        {
          href: whatsappUrl(),
          label: text.links.whatsapp.label,
          text: isolateLtr(localPhone(companyData.whatsapp)),
        },
      ]}
    />
  </StatusPage>
);
