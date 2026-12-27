import { Download, Github, Linkedin, Mail } from "lucide-react";

import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import { btnOff, btnOutline } from "./decor";

export const socialItems = [
  { label: "GitHub", url: profile.github, Icon: Github },
  { label: "LinkedIn", url: profile.linkedin, Icon: Linkedin },
  { label: "Email", url: profile.email ? `mailto:${profile.email}` : null, Icon: Mail },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socialItems.map(({ label, url, Icon }) => {
        const circle =
          "flex size-11 items-center justify-center rounded-full border bg-lace shadow-paper transition duration-300";
        return (
          <li key={label}>
            {url ? (
              <a
                href={url}
                aria-label={label}
                {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                className={cn(
                  circle,
                  "border-rose text-rose-deep hover:-translate-y-0.5 hover:bg-blush",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label} link to be added`}
                title={`${label} — to be added`}
                className={cn(circle, "border-dashed border-dusty text-brown/70")}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function CvButton({ className, primary }: { className?: string; primary?: string }) {
  if (profile.cvUrl) {
    return (
      <a href={profile.cvUrl} download className={cn(primary ?? btnOutline, className)}>
        <Download className="size-4" aria-hidden="true" />
        Download CV
      </a>
    );
  }
  return (
    <button type="button" disabled title="CV coming soon" className={cn(btnOff, className)}>
      <Download className="size-4" aria-hidden="true" />
      Download CV
      <span className="sr-only"> (coming soon)</span>
    </button>
  );
}
