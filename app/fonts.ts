import { Archivo, Noto_Kufi_Arabic } from "next/font/google";

export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-latin",
});

/** Only downloaded when Arabic glyphs are on the page, so it is not preloaded. */
export const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  variable: "--font-arabic",
});
