import { GraduationCap, Heart } from "lucide-react";

import { profile } from "@/data/profile";

import { Reveal, Rose, SectionHeading, Washi, chip } from "./decor";
import { Polaroid } from "./Hero";

export function About() {
  const { education } = profile;
  return (
    <section id="about" className="bg-paper px-4 py-24 sm:px-6">
      <SectionHeading title="About Me" subtitle="A little story about my journey." script="dear diary" />
      <Reveal className="mx-auto max-w-5xl">
        <div className="paper-card relative grid gap-10 p-6 sm:p-10 md:grid-cols-[0.8fr_1.2fr]">
          <Washi className="-top-3 left-1/2 -ml-13 rotate-1" />
          <div className="space-y-8">
            <Polaroid caption="that's me" className="mx-auto max-w-60 -rotate-3" />
            <div className="relative border border-blush bg-ivory p-5">
              <Washi className="washi-sage -top-3 left-4 w-16 -rotate-6" />
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
                <GraduationCap className="size-5 text-rose" aria-hidden="true" />
                Education
              </h3>
              <p className="mt-2 font-semibold text-ink">{education.university}</p>
              <p className="text-brown">{education.degree}</p>
              <p className="mt-2 inline-block rounded-full bg-blush px-3 py-0.5 text-sm font-semibold text-rose-deep">
                GPA {education.gpa}
              </p>
            </div>
          </div>

          <div>
            <div className="ruled-paper space-y-[1.85rem] leading-[1.85rem] text-ink">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 font-script text-3xl leading-snug text-rose-deep">
              “{profile.motto}”
            </p>

            <h3 className="mt-8 font-display text-xl font-semibold text-ink">Career interests</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.careerInterests.map((interest) => (
                <li key={interest} className={chip}>
                  {interest}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-xl font-semibold text-ink">Personal strengths</h3>
            <ul className="mt-3 space-y-2">
              {profile.strengths.map((strength) => (
                <li key={strength} className="flex items-start gap-2.5 text-ink">
                  <Heart className="mt-1.5 size-3.5 shrink-0 fill-dusty text-rose" aria-hidden="true" />
                  {strength}
                </li>
              ))}
            </ul>
          </div>
          <Rose className="absolute -right-5 -bottom-6 w-16 rotate-12" />
        </div>
      </Reveal>
    </section>
  );
}
