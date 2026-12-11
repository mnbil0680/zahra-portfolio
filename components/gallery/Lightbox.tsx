"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { WorkImage } from "@/lib/types";

type Props = {
  images: WorkImage[];
  startIndex?: number;
  onClose: () => void;
};

/**
 * A10–A12. Native <dialog> supplies the focus trap, ESC handling, inert
 * background and focus restoration. Arrow keys move between images; +/- and
 * double-click zoom. Zoomed images pan with native scroll.
 */
export function Lightbox({ images, startIndex = 0, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startIndex);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onDialogClose = () => onClose();
    dialog.addEventListener("close", onDialogClose);
    return () => dialog.removeEventListener("close", onDialogClose);
  }, [onClose]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((n) => Math.min(n + 1, images.length - 1));
      if (e.key === "ArrowLeft") setIndex((n) => Math.max(n - 1, 0));
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.5, 2.5));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.5, 1));
      if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [images.length]);

  const image = images[index];
  if (!image) return null;

  const control =
    "grid size-12 place-items-center rounded-full border-[length:var(--stroke)] border-ink bg-sunshine text-ink disabled:opacity-40";

  return (
    <dialog
      ref={ref}
      aria-label="Painting viewer"
      className="m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-ink/92 p-0 text-cream backdrop:bg-transparent"
    >
      <div className="relative flex h-full w-full flex-col">
        <div className="flex items-center justify-between gap-4 p-4">
          <p className="font-display text-[1.0625rem] font-semibold">
            {index + 1} / {images.length}
          </p>
          <button type="button" onClick={close} className={control} aria-label="Close viewer">
            <X aria-hidden className="h-6 w-6" strokeWidth={2.5} />
          </button>
        </div>

        <m.div
          key={image.src}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 overflow-auto overscroll-contain"
        >
          <div className="grid min-h-full place-items-center p-4">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="100vw"
              onDoubleClick={() => setZoom((z) => (z === 1 ? 2.5 : 1))}
              style={{ transform: `scale(${zoom})`, transition: "transform var(--dur-base) var(--ease-out)" }}
              className="max-h-[72vh] w-auto max-w-full cursor-zoom-in object-contain"
            />
          </div>
        </m.div>

        <div className="flex items-center justify-center gap-3 p-4">
          <button
            type="button"
            onClick={() => setIndex((n) => Math.max(n - 1, 0))}
            disabled={index === 0}
            className={control}
            aria-label="Previous image"
          >
            <ChevronLeft aria-hidden className="h-6 w-6" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(z - 0.5, 1))}
            disabled={zoom <= 1}
            className={control}
            aria-label="Zoom out"
          >
            <ZoomOut aria-hidden className="h-6 w-6" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(z + 0.5, 2.5))}
            disabled={zoom >= 2.5}
            className={control}
            aria-label="Zoom in"
          >
            <ZoomIn aria-hidden className="h-6 w-6" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => setIndex((n) => Math.min(n + 1, images.length - 1))}
            disabled={index === images.length - 1}
            className={control}
            aria-label="Next image"
          >
            <ChevronRight aria-hidden className="h-6 w-6" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
