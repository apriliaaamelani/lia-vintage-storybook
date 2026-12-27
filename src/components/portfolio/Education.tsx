import { GraduationCap } from "lucide-react";

import { profile } from "@/data/profile";

import { Bow, Reveal, Rose, SectionHeading, Washi } from "./decor";

export function Education() {
  const { education } = profile;
  const rows = [
    { label: "University", value: education.university },
    { label: "Degree", value: education.degree },
    { label: "Faculty", value: education.faculty },
    { label: "GPA", value: education.gpa },
  ];
  return (
    <section id="education" className="relative bg-blush-paper px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading title="Education" script="where it all began" />
      <Reveal className="mx-auto max-w-4xl">
        <article className="paper-card relative grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[auto_1fr]">
          <Washi className="-top-3 left-10 -rotate-3" />
          <Washi className="washi-sage -top-3 right-10 rotate-2" />
          <div aria-hidden="true" className="relative mx-auto flex size-44 items-center justify-center rounded-full border border-dusty bg-ivory shadow-paper">
            <span className="absolute inset-2 rounded-full border border-dashed border-dusty" />
            {education.logoUrl ? (
              <img
                src={education.logoUrl}
                alt=""
                width={400}
                height={534}
                loading="lazy"
                className="relative h-28 w-auto"
              />
            ) : (
              <GraduationCap className="size-20 text-rose" strokeWidth={1.2} />
            )}
            <Rose className="absolute -bottom-3 -left-3 w-14 -rotate-12" />
            <Rose className="absolute -top-2 -right-3 w-11 rotate-12" />
            <Bow className="absolute -bottom-6 left-1/2 -ml-7 w-14" />
          </div>
          <dl className="divide-y divide-dashed divide-dusty">
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="text-sm font-semibold tracking-[0.14em] text-rose-deep uppercase">
                  {row.label}
                </dt>
                <dd className="font-display text-xl text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </Reveal>
    </section>
  );
}
