"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/data/gallery";

export interface GalleryEntry extends GalleryItem {
  caption: string;
  openLabel: string;
}

interface GalleryGridProps {
  items: GalleryEntry[];
  categories: { id: GalleryCategory; label: string }[];
  labels: { filter: string; close: string; previous: string; next: string; error: string };
}

const roundButton =
  "grid h-12 w-12 shrink-0 place-items-center rounded bg-wall text-navy hover:bg-on-paint active:bg-line";

export const GalleryGrid = ({ items, categories, labels }: GalleryGridProps) => {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [failedId, setFailedId] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = category === "all" ? items : items.filter((item) => item.category === category);
  const selectedIndex = visible.findIndex((item) => item.id === selectedId);
  const selected = visible[selectedIndex];

  useEffect(() => {
    if (selectedId !== null && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selectedId]);

  const step = (direction: 1 | -1) => {
    const next = (selectedIndex + direction + visible.length) % visible.length;
    setFailedId(null);
    setSelectedId(visible[next].id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.target instanceof HTMLVideoElement) return;
    const isRtl = document.documentElement.dir === "rtl";
    if (event.key === "ArrowRight") step(isRtl ? -1 : 1);
    if (event.key === "ArrowLeft") step(isRtl ? 1 : -1);
  };

  return (
    <>
      <div role="group" aria-label={labels.filter} className="mb-8 flex flex-wrap gap-2">
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
            className="min-h-11 rounded border-2 border-control bg-wall px-4 font-semibold text-ink hover:border-navy active:bg-line aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {visible.map((item) => (
          <li key={item.id} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              aria-label={item.openLabel}
              onClick={() => setSelectedId(item.id)}
              className="group block w-full text-start"
            >
              <span className="relative block overflow-hidden rounded bg-line">
                <Image
                  src={item.poster ?? item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1280px) 300px, (min-width: 768px) 32vw, 48vw"
                  className="h-auto w-full"
                />
                {item.type === "video" && (
                  <span className="absolute bottom-2 start-2 grid h-11 w-11 place-items-center rounded bg-stripe text-white group-hover:bg-stripe-deep">
                    <Play className="h-5 w-5 fill-current" aria-hidden />
                  </span>
                )}
              </span>
              <span className="mt-1.5 block text-sm font-medium text-muted group-hover:text-paint group-hover:underline">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={selected?.caption}
        onClose={() => setSelectedId(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="lightbox on-paint m-auto max-h-[100dvh] w-full max-w-6xl bg-transparent p-3 text-white sm:p-6"
      >
        {selected && (
          <figure>
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                aria-label={labels.close}
                onClick={() => dialogRef.current?.close()}
                className={roundButton}
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            {failedId === selected.id ? (
              <p role="alert" className="grid min-h-64 place-items-center">
                {labels.error}
              </p>
            ) : selected.type === "video" ? (
              <video
                key={selected.id}
                src={selected.src}
                poster={selected.poster}
                aria-label={selected.caption}
                controls
                autoPlay
                muted
                playsInline
                onError={() => setFailedId(selected.id)}
                className="mx-auto h-[70dvh] max-w-full"
              />
            ) : (
              <Image
                key={selected.id}
                src={selected.src}
                alt={selected.caption}
                width={selected.width}
                height={selected.height}
                sizes="(min-width: 1152px) 1100px, 100vw"
                onError={() => setFailedId(selected.id)}
                className="mx-auto h-[70dvh] w-auto max-w-full object-contain"
              />
            )}

            <div className="mt-3 flex items-center justify-between gap-4">
              <button
                type="button"
                aria-label={labels.previous}
                onClick={() => step(-1)}
                className={roundButton}
              >
                <ChevronLeft className="h-6 w-6 rtl:rotate-180" aria-hidden />
              </button>
              <figcaption aria-live="polite" className="text-center font-semibold">
                {selected.caption}
                <span className="block text-sm font-normal tabular-nums text-on-paint" dir="ltr">
                  {selectedIndex + 1} / {visible.length}
                </span>
              </figcaption>
              <button
                type="button"
                aria-label={labels.next}
                onClick={() => step(1)}
                className={roundButton}
              >
                <ChevronRight className="h-6 w-6 rtl:rotate-180" aria-hidden />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
};
