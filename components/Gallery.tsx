"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import type { GalleryImage } from "@/lib/data";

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
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <p className="section-eyebrow">Gallery</p>
          <h2 id="gallery-title" className="section-title">
            Recent work
          </h2>
        </div>

        <ul className="gallery-grid" data-reveal-group>
          {images.map((image) => (
            <li key={image.src} data-reveal-item>
              <button type="button" className="gallery-item" onClick={() => open(image)} aria-label={`View larger: ${image.alt}`}>
                <Image src={image.src} alt="" fill sizes="(max-width: 480px) 90vw, (max-width: 760px) 45vw, 380px" />
              </button>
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
        <button
          type="button"
          className="icon-button lightbox__close"
          aria-label="Close photo"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={22} weight="bold" aria-hidden="true" />
        </button>
        {active && (
          // A plain <img>: the lightbox shows the file at its own size.
          // eslint-disable-next-line @next/next/no-img-element
          <img className="lightbox__img" src={active.src} alt={active.alt} width={active.width} height={active.height} />
        )}
      </dialog>
    </section>
  );
}
