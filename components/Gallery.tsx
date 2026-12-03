"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import type { GalleryImage } from "@/lib/data";
import { IconButton } from "./IconButton";
import { SectionHead } from "./SectionHead";

/**
 * Photo grid with a lightbox. The lightbox is a native <dialog>, which gives
 * focus trapping, Escape to close and focus return for free.
 */
export function Gallery({ images }: { images: GalleryImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryImage | null>(null);

  function open(image: GalleryImage) {
    setActive(image);
    dialogRef.current?.showModal();
  }

  return (
    <section id="gallery" className="section field-paper" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHead id="gallery-title" title="Recent work" />

        <ul className="gallery-grid">
          {images.map((image) => (
            <li key={image.src} className="gallery-cell">
              <button
                type="button"
                className="gallery-item"
                onClick={() => open(image)}
                aria-label={`View larger: ${image.alt}`}
                data-reveal-img
              >
                <Image src={image.src} alt="" fill sizes="(max-width: 760px) 90vw, 50vw" />
              </button>
              <p className="gallery-caption rule-top">
                <span>{image.alt}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={active?.alt ?? "Photo"}
        onClose={() => setActive(null)}
        // A click on the backdrop lands on the dialog itself, not its children.
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <IconButton
          className="lightbox__close"
          label="Close photo"
          shortcut="Esc"
          onClick={() => dialogRef.current?.close()}
          icon={<X size={22} weight="bold" aria-hidden="true" />}
        />
        {active && (
          // A plain <img>: the lightbox shows the file at its own size.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="lightbox__img"
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            style={{ "--ratio": active.width / active.height } as React.CSSProperties}
          />
        )}
      </dialog>
    </section>
  );
}
