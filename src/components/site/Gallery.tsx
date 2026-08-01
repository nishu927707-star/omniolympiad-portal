import { X } from "lucide-react";
import { useState } from "react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PHOTOS = [
  { src: gallery1, alt: "Students receiving certificates at the felicitation ceremony", span: "lg:col-span-2 lg:row-span-2" },
  { src: gallery2, alt: "Students filling OMR answer sheets during the examination", span: "" },
  { src: gallery3, alt: "Principal and teachers with prize-winning students", span: "" },
  { src: gallery4, alt: "Trophy, medals and certificates prepared for the award ceremony", span: "" },
  { src: gallery5, alt: "Auditorium filled with students and parents at the awards event", span: "" },
  { src: gallery6, alt: "Two students preparing together in the school library", span: "lg:col-span-2" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="From Past Sessions"
          description="Examination days, felicitation ceremonies and school-level recognitions from previous Omniolympiad sessions."
        />

        <div className="mt-12 grid auto-rows-[180px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px]">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.alt} delay={index * 80} className={photo.span}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className="group h-full w-full overflow-hidden rounded-md border border-border bg-card card-lift"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null ? (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close image"
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <figure className="max-h-[85vh] w-full max-w-4xl animate-[scale-in_0.25s_ease]">
            <img
              src={PHOTOS[active]!.src}
              alt={PHOTOS[active]!.alt}
              className="max-h-[75vh] w-full rounded-md object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {PHOTOS[active]!.alt}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
