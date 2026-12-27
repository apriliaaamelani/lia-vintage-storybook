import { skillCategories } from "@/data/skills";

import { Reveal, SectionHeading, Washi, chip } from "./decor";

export function Skills() {
  return (
    <section id="skills" className="relative bg-blush-paper px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading
        title="My Skills"
        subtitle="Tools and technologies I use to bring ideas to life."
        script="my little toolbox"
      />
      <ul className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
          <li key={category.title}>
            <Reveal delay={(index % 3) * 90} className="h-full">
              <article className="paper-card paper-lift relative h-full px-6 pt-9 pb-7">
                <Washi className={`-top-3 left-1/2 -ml-13 ${index % 2 ? "washi-sage rotate-2" : "-rotate-2"}`} />
                <p className="font-script text-2xl text-rose-deep">{category.note}</p>
                <h3 className="font-display text-2xl font-semibold text-ink">{category.title}</h3>
                <div className="my-4 border-t border-dashed border-dusty" />
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className={chip}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
