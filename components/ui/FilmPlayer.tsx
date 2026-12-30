"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function FilmPlayer({
  title,
  duration,
  playLabel,
  closeLabel,
}: {
  title: string;
  duration: string;
  playLabel: string;
  closeLabel: string;
}) {
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    void videoRef.current?.play().catch(() => undefined);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={playLabel}
        className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-[20px] bg-plum text-left shadow-film md:rounded-[28px]"
      >
        <Image
          src="/images/film-cover.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 576px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b0b1e1a] via-[#2b0b1e40] to-[#2b0b1ef2]" />
        <p className="absolute bottom-5 left-4 right-16 font-heading text-[18px] font-semibold text-white md:bottom-6 md:left-7 md:text-[28px]">
          {title}
        </p>
        <span className="absolute bottom-5 right-4 rounded-lg bg-plum px-2 py-0.5 text-[14px] text-white md:bottom-6 md:right-5 md:px-3 md:py-1 md:text-[16px]">
          {duration}
        </span>
        <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber shadow-[0_6px_20px_#0000004d] md:size-[88px]">
          <img src="/icons/play.svg" alt="" width={31.68} height={31.68} />
        </span>
      </button>
      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141414cc] p-4 md:p-8"
              onClick={() => setOpen(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative w-full max-w-[1100px] pt-12"
                onClick={(event) => event.stopPropagation()}
              >
                <h2 id={titleId} className="sr-only">
                  {title}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={closeLabel}
                  className="absolute right-0 top-0 flex size-10 items-center justify-center rounded-full bg-white"
                >
                  <img src="/icons/close.svg" alt="" width={20} height={20} />
                </button>
                <video
                  ref={videoRef}
                  className="aspect-video w-full rounded-[20px] bg-plum md:rounded-[28px]"
                  controls
                  playsInline
                  autoPlay
                  poster="/images/film-cover.jpg"
                >
                  <source src="/films/hero.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
