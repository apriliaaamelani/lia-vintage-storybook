/** Timeline entries. `null` / empty fields show a "to be added" note. */
export type ExperienceEntry = {
  organization: string;
  role: string | null;
  date: string | null;
  description: string | null;
  skills: string[];
};

export const experience: ExperienceEntry[] = [
  {
    organization: "Coding Camp Powered by DBS Foundation",
    role: null,
    date: null,
    description: null,
    skills: [],
  },
  {
    organization: "AWS AI Academy",
    role: null,
    date: null,
    description: null,
    skills: [],
  },
  {
    organization: "Microsoft Elevate Training Center",
    role: null,
    date: null,
    description: null,
    skills: [],
  },
  {
    organization: "Professional Work Experience",
    role: null,
    date: null,
    description: null,
    skills: [],
  },
];
