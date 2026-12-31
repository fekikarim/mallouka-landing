import { companyData } from "@/data/company";

const digits = (phone: string) => phone.replace(/\D/g, "");

export const telHref = (phone: string) => `tel:+${digits(phone)}`;

export const whatsappUrl = (phone: string = companyData.whatsapp) =>
  `https://wa.me/${digits(phone)}`;

export const whatsappMessageUrl = (message: string) =>
  `${whatsappUrl()}?text=${encodeURIComponent(message)}`;

/** "+216 24 270 888" -> "24 270 888", as printed on the shopfront. */
export const localPhone = (phone: string) => phone.replace(/^\+216\s*/, "");

/** Keeps a phone number readable left to right inside Arabic text. */
export const isolateLtr = (value: string) => `\u2066${value}\u2069`;
