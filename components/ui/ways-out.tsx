import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface WaysOutProps {
  title: string;
  links: { href: string; label: string; text: string }[];
}

/** The links on the blue base of a status page. */
export const WaysOut = ({ title, links }: WaysOutProps) => (
  <nav aria-labelledby="ways-out">
    <h2 id="ways-out" className="heading">
      {title}
    </h2>
    <ul
      className={cn(
        "mt-5 grid gap-x-8",
        links.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"
      )}
    >
      {links.map(({ href, label, text }) => (
        <li key={href}>
          <a
            href={href}
            className="way-out"
            {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <span>
              <span className="block font-bold">{label}</span>
              <span className="mt-0.5 block text-on-paint">{text}</span>
            </span>
            <ArrowRight className="way-out-arrow h-5 w-5 shrink-0" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  </nav>
);
