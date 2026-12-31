"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { whatsappMessageUrl, whatsappUrl } from "@/lib/contact";

const MAX_MODEL_LENGTH = 80;
const VALUE = "{value}";

interface RequestFormProps {
  brands: { name: string; logo: string }[];
  needs: string[];
  labels: {
    brand: string;
    otherBrand: string;
    model: string;
    modelPlaceholder: string;
    need: string;
    preview: string;
    greeting: string;
    brandLine: string;
    modelLine: string;
    needLine: string;
    send: string;
    note: string;
  };
}

/**
 * Writes a WhatsApp message from three optional answers. Nothing is stored or
 * sent by this site. Without JavaScript the form still opens WhatsApp with the
 * model as the message, because that field is named `text`.
 */
export const RequestForm = ({ brands, needs, labels }: RequestFormProps) => {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [need, setNeed] = useState(needs[0]);

  const message = [
    labels.greeting,
    brand && labels.brandLine.replace(VALUE, () => brand),
    model.trim() && labels.modelLine.replace(VALUE, () => model.trim()),
    labels.needLine.replace(VALUE, () => need),
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(whatsappMessageUrl(message), "_blank", "noopener,noreferrer");
  };

  const options = [...brands, { name: labels.otherBrand, logo: null }];

  return (
    <form action={whatsappUrl()} method="get" onSubmit={handleSubmit}>
      <fieldset id="brands">
        <legend className="mb-3 font-bold">{labels.brand}</legend>
        <div className="grid grid-cols-5 gap-1.5 md:grid-cols-6 md:gap-2 lg:grid-cols-10">
          {options.map(({ name, logo }) => (
            <label
              key={name}
              title={name}
              className={cn(
                "relative grid h-14 cursor-pointer place-items-center rounded border-2 border-line bg-wall p-1.5 md:h-[4.5rem] md:p-2.5",
                "hover:border-control active:bg-plaster",
                "has-[:checked]:border-stripe has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-paint"
              )}
            >
              <input
                type="radio"
                name="brand"
                value={name}
                checked={brand === name}
                onChange={() => setBrand(name)}
                className="peer absolute inset-0 cursor-pointer appearance-none focus-visible:outline-none"
              />
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- small SVG logos need no optimizer
                <img
                  src={logo}
                  alt={name}
                  width={96}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none h-full max-h-10 w-full object-contain"
                />
              ) : (
                <span className="pointer-events-none text-sm font-bold">{name}</span>
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1.5 bg-stripe peer-checked:block"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <div className="grid content-start gap-5">
          <div>
            <label htmlFor="request-model" className="mb-2 block font-bold">
              {labels.model}
            </label>
            <input
              id="request-model"
              name="text"
              type="text"
              autoComplete="off"
              maxLength={MAX_MODEL_LENGTH}
              placeholder={labels.modelPlaceholder}
              value={model}
              onChange={(event) => setModel(event.target.value)}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="request-need" className="mb-2 block font-bold">
              {labels.need}
            </label>
            <div className="relative">
              <select
                id="request-need"
                value={need}
                onChange={(event) => setNeed(event.target.value)}
                className="field cursor-pointer appearance-none pe-12"
              >
                {needs.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute end-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <p id="request-preview-label" className="mb-2 font-bold">
            {labels.preview}
          </p>
          <p
            aria-labelledby="request-preview-label"
            role="group"
            className="min-h-32 grow whitespace-pre-line break-words rounded border-s-4 border-paint bg-wall px-4 py-3"
          >
            {message}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary shrink-0 px-7 text-lg">
          <MessageCircle className="h-5 w-5" aria-hidden />
          {labels.send}
        </button>
        <p className="max-w-md text-sm text-muted">{labels.note}</p>
      </div>
    </form>
  );
};
