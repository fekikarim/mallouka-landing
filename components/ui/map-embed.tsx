"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";

interface MapEmbedProps {
  photo: string;
  photoAlt: string;
  embedUrl: string;
  title: string;
  showLabel: string;
  note: string;
}

/** Shows the street view of the premises; Google Maps loads only on request. */
export const MapEmbed = ({ photo, photoAlt, embedUrl, title, showLabel, note }: MapEmbedProps) => {
  const [isMapVisible, setIsMapVisible] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-line">
      {isMapVisible ? (
        <iframe
          ref={(frame) => frame?.focus()}
          src={embedUrl}
          title={title}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded bg-wall p-2">
            <button
              type="button"
              onClick={() => setIsMapVisible(true)}
              className="btn btn-outline min-h-11"
            >
              <MapPin className="h-5 w-5" aria-hidden />
              {showLabel}
              <span className="sr-only">: {title}</span>
            </button>
            <p className="px-1 text-sm text-muted">{note}</p>
          </div>
        </>
      )}
    </div>
  );
};
