import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { btnPrimary } from "./decor";
import { CvButton, SocialLinks } from "./links";

export function Hero() {
  return (
    <section id="home" className="bg-ivory px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.45fr_1fr] lg:gap-20">
        <div className="rise-in">
          <p className="flex items-center gap-3 text-sm font-medium tracking-[0.14em] text-rose-deep uppercase">
            <span className="h-px w-8 bg-dusty" />{profile.focusLine}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.1] font-medium tracking-tight text-ink">{profile.name}</h1>
          <p className="mt-3 font-display text-xl text-rose-deep italic lg:text-3xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brown">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className={btnPrimary}>View projects <ArrowDown className="size-4" aria-hidden="true" /></a>
            <CvButton />
          </div>
          <SocialLinks className="mt-6" />
        </div>
        {profile.photoUrl && (
          <div className="relative mx-auto w-full max-w-72 md:max-w-sm">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full rounded-b-2xl border border-dusty" />
            <img src={profile.photoUrl} alt={profile.name} width={960} height={1200} className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl bg-blush object-cover object-top" />
          </div>
        )}
      </div>
    </section>
  );
}
