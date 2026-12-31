"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

interface MobileMenuProps {
  items: { label: string; href: string }[];
  openLabel: string;
  closeLabel: string;
}

export const MobileMenu = ({ items, openLabel, closeLabel }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [isOpen]);

  const Icon = isOpen ? X : Menu;

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? closeLabel : openLabel}
        onClick={() => setIsOpen((open) => !open)}
        className="grid h-11 w-11 place-items-center rounded text-navy hover:bg-plaster active:bg-line"
      >
        <Icon className="h-6 w-6" aria-hidden />
      </button>

      <ul
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b-4 border-stripe bg-wall px-[--space-gutter] pb-4 pt-2"
      >
        {items.map((item) => (
          <li key={item.href} className="border-b border-line last:border-0">
            <a
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-14 items-center text-lg font-bold text-navy hover:text-paint active:bg-plaster"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
