import { experience } from "@/data/experience";

import { Reveal, Rose, SectionHeading, ToBeAdded, chip } from "./decor";

export function Journey() {
  return (
    <section id="experience" className="relative bg-linen px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading title="My Journey" script="step by step" />
      <ol className="relative mx-auto max-w-3xl space-y-10 before:absolute before:inset-y-2 before:left-5 before:border-l-2 before:border-dashed before:border-lace">
        {experience.map((entry, index) => (
          <li key={entry.organization} className="relative pl-16">
            <span
              aria-hidden="true"
              className="absolute top-3 left-0 flex size-10 items-center justify-center rounded-full bg-lace shadow-paper"
            >
              <Rose className="w-7" />
            </span>
            <Reveal delay={index * 60}>
              <article className="paper-card paper-lift relative p-6">
                <p className="absolute -top-3.5 right-5 -rotate-2 rounded-xs border border-dusty bg-blush px-3 py-0.5 text-sm font-semibold text-rose-deep shadow-paper">
                  {entry.date ?? "Date to be added"}
                </p>
                <h3 className="font-display text-2xl leading-snug font-semibold text-ink">
                  {entry.organization}
                </h3>
                <p className="mt-1 text-brown italic">
                  {entry.role ?? "Role or program to be added"}
                </p>
                <div className="mt-3">
                  {entry.description ? (
                    <p className="text-ink">{entry.description}</p>
                  ) : (
                    <ToBeAdded label="Description to be added" />
                  )}
                </div>
                {entry.skills.length ? (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills gained">
                    {entry.skills.map((skill) => (
                      <li key={skill} className={chip}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="lace-h absolute inset-x-0 bottom-0 rotate-180" />
    </section>
  );
}
