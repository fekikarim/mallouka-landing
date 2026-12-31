import type { Config } from "tailwindcss";

/** Values live in app/globals.css as CSS variables; this file only names them. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./sections/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "var(--color-wall)",
      wall: "var(--color-wall)",
      plaster: "var(--color-plaster)",
      line: "var(--color-line)",
      control: "var(--color-control)",
      ink: "var(--color-ink)",
      muted: "var(--color-muted)",
      navy: "var(--color-navy)",
      paint: { DEFAULT: "var(--color-paint)", deep: "var(--color-paint-deep)" },
      "on-paint": "var(--color-on-paint)",
      stripe: { DEFAULT: "var(--color-stripe)", deep: "var(--color-stripe-deep)" },
    },
    borderRadius: {
      none: "0",
      DEFAULT: "var(--radius)",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-latin)", "var(--font-arabic)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
