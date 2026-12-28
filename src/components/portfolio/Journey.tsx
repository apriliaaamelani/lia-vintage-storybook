import { useState } from "react";
import { ArrowLeft, ArrowRight, Camera, GraduationCap, Laptop } from "lucide-react";

import { photos } from "@/data/experience";
import { SectionHeading } from "./decor";

const icons = [Laptop, Camera, GraduationCap];
const button =
  "inline-flex cursor-pointer min-h-11 items-center gap-2 rounded-full border border-blush bg-lace px-4 text-sm font-semibold text-rose-deep transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-4";

export function Journey() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  if (!photo) return null;
  const Icon = icons[index] ?? Camera;
  const move = (step: number) =>
    setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <section id="experience" className="relative bg-linen px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading title="My Journey" />
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <article className="relative md:pl-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-rose-deep uppercase">
            Coding Camp
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Machine Learning Path
          </h3>
          <p className="mt-2 text-brown italic">Powered by DBS Foundation</p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-brown">
            I chose the Machine Learning path at Coding Camp to explore how computers learn from
            examples. What interests me most is the step from finding a pattern in familiar data to
            seeing how well it holds up with new data.
          </p>
        </article>
        <div role="group" aria-label="Coding Camp photo album" className="min-w-0">
          <div className="grid h-[22rem] place-items-center sm:h-[26rem]">
            <figure className="relative w-fit max-w-[94%] rounded-sm bg-lace p-3 pb-4 shadow-paper ring-1 ring-black/10">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-6 bg-dusty/50"
              />
              {photo.src ? (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className="block h-auto max-h-[17rem] w-auto max-w-full object-contain sm:max-h-[21rem]"
                />
              ) : (
                <div
                  className={`grid place-content-center justify-items-center gap-3 text-rose-deep ${photo.preview}`}
                >
                  <Icon size={48} strokeWidth={1.2} aria-hidden="true" />
                  <span className="font-display text-xl italic">Photo {index + 1}</span>
                </div>
              )}
              <figcaption className="mt-3 text-center font-display text-lg text-brown italic">
                Coding Camp · 0{index + 1}
              </figcaption>
            </figure>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3 sm:gap-6">
            <button type="button" className={button} onClick={() => move(-1)}>
              <ArrowLeft size={16} aria-hidden="true" /> Back
            </button>
            <span aria-live="polite" aria-atomic="true" className="text-sm tabular-nums text-brown">
              {index + 1} / {photos.length}
            </span>
            <button type="button" className={button} onClick={() => move(1)}>
              Next <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="lace-h absolute inset-x-0 bottom-0 rotate-180" />
    </section>
  );
}
