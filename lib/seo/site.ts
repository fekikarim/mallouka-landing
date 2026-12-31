import type { Metadata, Viewport } from "next";
import { SITE_NAME, SITE_URL } from "./constants";

/** Shared by the pages and the 404. Titles, descriptions and previews are set per page. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  applicationName: SITE_NAME,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const siteViewport: Viewport = {
  themeColor: "#ffffff",
};
