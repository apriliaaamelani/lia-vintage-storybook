import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { PencilLine } from "lucide-react";

import { cn } from "@/lib/utils";

export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 62" className={className} aria-hidden="true">
      <path d="M38 30 25 58l8-5 5 7 4-28z" fill="var(--rose)" />
      <path d="M42 30l13 28-8-5-5 7-4-28z" fill="var(--rose-deep)" />
      <path d="M40 27C28 8 8 5 6 18s14 21 34 12z" fill="var(--dusty)" />
      <path d="M40 27C52 8 72 5 74 18S60 39 40 30z" fill="var(--dusty)" />
      <path
        d="M34 24C26 14 14 12 11 18M46 24c8-10 20-12 23-6"
        fill="none"
        stroke="var(--rose)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <ellipse cx="40" cy="28" rx="6" ry="7.5" fill="var(--rose)" />
    </svg>
  );
}

export function Rose({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true">
      <path d="M30 34C18 35 9 45 7 55c11 0 21-7 23-21z" fill="var(--sage)" />
      <path d="M30 34c12 1 21 11 23 21-11 0-21-7-23-21z" fill="var(--sage-deep)" opacity="0.75" />
      <circle cx="30" cy="24" r="16" fill="var(--dusty)" />
      <path
        d="M30 11a13 13 0 1 0 13 13M30 17a7 7 0 1 0 7 7"
        fill="none"
        stroke="var(--rose)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="30" cy="24" r="2.4" fill="var(--rose-deep)" />
    </svg>
  );
}

export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} aria-hidden="true">
      <path
        d="M4 12h38M78 12h38"
        stroke="var(--dusty)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path d="M48 12c-6-6-12-3-10 0s6 5 10 0z" fill="var(--sage)" />
      <path d="M72 12c6-6 12-3 10 0s-6 5-10 0z" fill="var(--sage)" />
      <circle cx="60" cy="12" r="8" fill="var(--dusty)" />
      <path
        d="M60 6a6 6 0 1 0 6 6"
        fill="none"
        stroke="var(--rose)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Washi({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("washi", className)} />;
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  subtitle,
  script,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  /** Small handwritten line above the title. */
  script?: string;
  /** Small uppercase sans-serif line above the title. */
  eyebrow?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      {script ? <p className="font-script text-3xl text-rose-deep">{script}</p> : null}
      {eyebrow ? (
        <p className="mb-3 font-plain text-sm font-medium tracking-[0.3em] text-rose-deep uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">{title}</h2>
      <Sprig className="mx-auto mt-3 h-6 w-32" />
      {subtitle ? <p className="mt-3 text-lg text-brown italic">{subtitle}</p> : null}
    </Reveal>
  );
}

/** Shown wherever real information has not been provided yet. */
export function ToBeAdded({ label = "To be added", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-dashed border-dusty bg-ivory px-2.5 py-1 text-sm text-brown italic",
        className,
      )}
    >
      <PencilLine className="size-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold tracking-wide text-primary-foreground shadow-paper transition duration-300 hover:-translate-y-0.5 hover:bg-rose-deep hover:shadow-lift cursor-pointer";

export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-rose bg-lace px-6 py-2.5 text-sm font-semibold tracking-wide text-rose-deep shadow-paper transition duration-300 hover:-translate-y-0.5 hover:bg-blush hover:shadow-lift cursor-pointer";

export const btnOff =
  "inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-dusty bg-ivory px-6 py-2.5 text-sm font-semibold tracking-wide text-brown cursor-not-allowed";

export const chip =
  "inline-flex items-center rounded-full border border-dusty/60 bg-ivory px-3 py-1 text-sm text-ink";
