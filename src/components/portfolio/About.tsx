import { GraduationCap } from "lucide-react";

import { profile } from "@/data/profile";

import { Reveal, SectionHeading, chip } from "./decor";

export function About() {
  const { education } = profile;
  return (
    <section id="about" className="bg-paper px-4 py-24 sm:px-6">
      <SectionHeading title="About Me" script="profile" />
      <Reveal className="mx-auto max-w-5xl">
        <div className="grid items-start gap-10 md:grid-cols-[1.65fr_1fr] lg:gap-16">
          <div className="md:order-last">
            <div className="rounded-2xl border border-blush bg-ivory p-6">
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
            <div className="space-y-4 text-lg leading-relaxed text-ink">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 font-display text-xl italic leading-snug text-rose-deep">
              “{profile.motto}”
            </p>

            <h3 className="mt-8 font-display text-xl font-semibold text-ink">Technical Focus</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.careerInterests.map((interest) => (
                <li key={interest} className={chip}>
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
