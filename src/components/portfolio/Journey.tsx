import { useState } from "react";
import { ArrowLeft, ArrowRight, Camera, GraduationCap, Laptop } from "lucide-react";

import { photos } from "@/data/experience";
import { chip, SectionHeading } from "./decor";

const heading = "mt-6 font-display text-xl font-semibold text-ink";
const skills = [
  "Python",
  "Machine Learning",
  "Model Deployment",
  "Data Preprocessing",
  "Teamwork",
  "Communication",
  "Problem Solving",
  "English Speaking",
  "Financial Literacy",
];

const icons = [Laptop, Camera, GraduationCap];
const button =
  "inline-flex w-24 justify-center cursor-pointer min-h-11 items-center gap-2 rounded-full border border-blush bg-lace px-4 text-sm font-semibold text-rose-deep transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-4";

export function Journey() {
  const [index, setIndex] = useState(0);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const photo = photos[index];
  if (!photo) return null;
  const Icon = icons[index] ?? Camera;
  const move = (step: number) =>
    setIndex((current) => (current + step + photos.length) % photos.length);

  return (
    <section id="experience" className="relative bg-linen px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading title="Experience" />
      <article lang="en" className="mx-auto max-w-6xl text-ink">
        <div className="grid items-center gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-2xl">
            <h3 className="font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">
              Coding Camp Powered by DBS Foundation
            </h3>
            <p className="mt-3 flex flex-col gap-1 text-rose-deep sm:flex-row sm:items-center sm:gap-4">
              <span className="font-semibold">Machine Learning Engineer</span>
              <span className="text-sm sm:border-l sm:border-dusty sm:pl-4">
                February – July 2025
              </span>
            </p>
            <h4 className={heading}>Experience Overview</h4>
            <p className="mt-2 leading-relaxed text-brown">
              During this intensive program, I used Python to prepare data, train machine learning
              models, and evaluate their performance. I also studied personal finance and practiced
              speaking English with native speakers.
            </p>
            <h4 className={heading}>Key Contributions</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-brown marker:text-rose">
              <li>
                Worked with front-end, back-end, and machine learning teammates to build our
                capstone web application.
              </li>
              <li>
                Helped implement model inference and deploy the model so the application could
                generate predictions.
              </li>
            </ul>
            <div className="mt-6 rounded-r-xl border-l-2 border-dusty bg-lace/70 px-5 py-4">
              <h4 className="font-display text-xl font-semibold text-rose-deep">Project Outcome</h4>
              <p className="mt-1 leading-relaxed">
                Our team built a web application that uses machine learning to detect diseases and
                abnormalities in oil palm leaves.
              </p>
            </div>
          </div>
          <div role="group" aria-label="Coding Camp photo album" className="min-w-0">
            <div className="grid h-[22rem] grid-cols-1 place-items-center sm:h-[26rem]">
              <figure className="relative w-fit max-w-[94%] rounded-sm bg-lace p-3 pb-4 shadow-paper ring-1 ring-black/10">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-6 bg-dusty/50"
                />
                {photo.src && !unavailable.includes(photo.src) ? (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    onError={(event) => {
                      const url = event.currentTarget.getAttribute("src");
                      if (url) setUnavailable((previous) => [...previous, url]);
                    }}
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
              <span
                aria-live="polite"
                aria-atomic="true"
                className="text-sm tabular-nums text-brown"
              >
                {index + 1} / {photos.length}
              </span>
              <button type="button" className={button} onClick={() => move(1)}>
                Next <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-2xl border-t border-dusty/50 pt-6 lg:max-w-none">
          <h4 className="font-display text-xl font-semibold">Skills Developed</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className={chip}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </article>
      <div aria-hidden="true" className="lace-h absolute inset-x-0 bottom-0 rotate-180" />
    </section>
  );
}
