import { ArrowUpRight, Mail } from "lucide-react";

import { profile } from "@/data/profile";

import { Reveal, SectionHeading, btnPrimary } from "./decor";
import { socialItems } from "./links";

export function Contact() {
  return (
    <section id="contact" className="bg-ivory px-5 sm:px-8">
      <SectionHeading title="Let's Connect" />
      <Reveal className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-ink">
            I welcome opportunities to work on machine learning, MLOps, and data engineering
            projects. To discuss a role or collaboration, send me a brief overview of your team and
            what you’re building.
          </p>
          {profile.email && (
            <div className="mt-6">
              <a href={`mailto:${profile.email}`} className={btnPrimary}>
                <Mail className="size-4" aria-hidden="true" />
                Send an email
              </a>
            </div>
          )}
        </div>
        <ul className="divide-y divide-blush">
          {socialItems.map(({ label, url, Icon }) =>
            url ? (
              <li key={label}>
                <a
                  href={url}
                  {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                  className="group flex items-center gap-4 py-4 text-ink transition-colors hover:text-rose-deep"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush/50 text-rose-deep">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{label}</span>
                    <span className="block text-sm text-brown [overflow-wrap:anywhere]">
                      {url.startsWith("mailto:")
                        ? profile.email
                        : label === "GitHub"
                          ? "View repositories"
                          : "View professional profile"}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-rose-deep" aria-hidden="true" />
                </a>
              </li>
            ) : null,
          )}
        </ul>
      </Reveal>
    </section>
  );
}
