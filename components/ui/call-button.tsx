import { Phone } from "lucide-react";
import { companyData } from "@/data/company";
import { telHref } from "@/lib/contact";

/** Hidden on phones, where the action bar already has a call button. */
export const CallButton = ({ label }: { label: string }) => (
  <a
    href={telHref(companyData.phone)}
    className="btn btn-outline hidden px-6 text-lg md:inline-flex"
  >
    <Phone className="h-5 w-5" aria-hidden />
    {label}
  </a>
);
