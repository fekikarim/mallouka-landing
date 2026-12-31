import { cn } from "@/lib/cn";

/** Supplied logo, trimmed to its artwork. Decorative: the link around it is named. */
export const Logo = ({ className }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- 23 kB, already sized for 2x screens
  <img
    src="/assets/logo/mallouka-motors-logo-cropped.webp"
    alt=""
    width={448}
    height={200}
    className={cn("w-auto", className)}
  />
);
