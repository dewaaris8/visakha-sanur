"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  images: string[];
  layout?: "masonry" | "mosaic";
  portrait?: boolean;
  alt?: string;
  showViewAll?: boolean;
};

export default function Gallery({
  images,
  layout = "masonry",
  portrait = false,
  alt = "Visakha Sanur",
  showViewAll = true,
}: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [w, h] = portrait ? [768, 1152] : [1536, 1024];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i! + 1) % images.length);
      if (e.key === "ArrowLeft")
        setOpen((i) => (i! - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  const shown = layout === "mosaic" ? images.slice(0, 5) : images;
  const extra = images.length - 5;

  return (
    <>
      {layout === "masonry" ? (
        <div className="columns-2 gap-3 md:columns-3 [&>button]:mb-3">
          {shown.map((src, i) => (
            <button
              key={src}
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden"
              aria-label={`Open photo ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${alt} ${i + 1}`}
                width={w}
                height={h}
                sizes="(min-width:768px) 33vw, 50vw"
                className="h-auto w-full transition duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:h-[34rem] md:grid-cols-4 md:grid-rows-2">
          {shown.map((src, i) => (
            <button
              key={src}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-square md:aspect-auto"}`}
              aria-label={`Open photo ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${alt} ${i + 1}`}
                fill
                sizes={i === 0 ? "(min-width:768px) 40vw, 100vw" : "25vw"}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              {showViewAll && i === 4 && extra > 0 && (
                <span className="absolute inset-0 flex items-center justify-center bg-jungle/60 text-sm text-stone">
                  View all {images.length} photos
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-jungle/95 p-4"
          onClick={() => setOpen(null)}
        >
          <Image
            src={images[open]}
            alt=""
            width={w}
            height={h}
            sizes="90vw"
            className="max-h-[88vh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-5 top-5 text-sm text-stone"
            onClick={() => setOpen(null)}
          >
            Close
          </button>
          <button
            className="absolute left-3 top-1/2 px-3 py-6 text-3xl text-stone"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + images.length) % images.length);
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-3 top-1/2 px-3 py-6 text-3xl text-stone"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % images.length);
            }}
          >
            ›
          </button>
          <p className="absolute bottom-4 text-xs text-stone/60">
            {open + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
