import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";

import { profile } from "@/data/profile";

import { Bow, Rose, Washi, btnPrimary } from "./decor";
import { CvButton, SocialLinks } from "./links";

export function Polaroid({ caption, className }: { caption: string; className?: string }) {
  return (
    <figure className={`relative bg-lace p-3 pb-4 shadow-lift ${className ?? ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-blush-paper">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            width={960}
            height={1200}
            className="size-full object-cover object-top mix-blend-multiply"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 border border-dashed border-dusty p-4 text-center">
            <Rose className="w-16" />
            <p className="font-display text-lg text-rose-deep italic">Profile photo</p>
            <p className="text-sm text-brown">to be added</p>
          </div>
        )}
      </div>
      <figcaption className="pt-3 text-center font-script text-3xl text-rose-deep">
        {caption}
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-linen">
      {/* floral fabric + lace, like the reference */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-14 bg-floral sm:w-24 lg:w-[34%]" />
      <div aria-hidden="true" className="lace-v absolute inset-y-0 left-14 sm:left-24 lg:left-[34%]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-20 pb-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="paper-card rise-in relative px-6 py-10 sm:px-10">
          <Washi className="-top-3 left-8 -rotate-3" />
          <Washi className="washi-sage -top-3 right-8 rotate-2" />
          <p className="font-plain text-sm font-medium tracking-[0.25em] text-rose-deep uppercase sm:text-base">
            Welcome to My Portfolio
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
            Hi, I'm{" "}
            <span className="block font-script text-6xl leading-[1.15] font-normal text-rose sm:text-7xl">
              {profile.name}!
            </span>
          </h1>
          <p className="mt-4 font-display text-xl text-brown italic">{profile.role}</p>
          <p className="mt-1 text-sm font-semibold tracking-[0.14em] text-rose-deep uppercase">
            {profile.focusLine}
          </p>
          <p className="mt-5 max-w-xl text-[1.05rem] text-ink">{profile.intro}</p>
          <p className="mt-4 border-l-2 border-dusty pl-3 font-display text-brown italic">
            “{profile.tagline}”
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className={btnPrimary}>
              Explore My Projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <CvButton />
          </div>
          <SocialLinks className="mt-7" />
        </div>

        <div className="rise-in relative mx-auto w-full max-w-64 [animation-delay:200ms] sm:max-w-xs lg:max-w-sm">
          <Rose className="float-soft absolute -top-10 -left-10 z-10 w-20" style={{ "--tilt": "-14deg" } as CSSProperties} />
          <Rose className="float-soft absolute -right-8 -bottom-8 z-10 w-16 [animation-delay:2s]" style={{ "--tilt": "18deg" } as CSSProperties} />
          <Bow className="ribbon-sway absolute -top-9 left-1/2 z-10 -ml-10 w-20" />
          <Polaroid caption={`${profile.nickname} ♡`} className="rotate-2" />
        </div>
      </div>
      <div aria-hidden="true" className="lace-h absolute inset-x-0 bottom-0 rotate-180" />
    </section>
  );
}
