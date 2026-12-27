import portrait from "@/assets/profile/aprilia-melani-portrait.jpg.asset.json";
import universityLogo from "@/assets/profile/unama-logo.png.asset.json";

/**
 * Personal information. Edit values here; `null` means "not provided yet"
 * and the site shows a placeholder or switches the related button off.
 */
export const profile = {
  name: "Aprilia Melani",
  nickname: "Lia",
  initials: "AM",
  role: "AI & Machine Learning Engineer",
  portfolioName: "Aprilia Melani's Portfolio",
  tagline: "Turning Data into Intelligent Solutions.",
  motto: "Learning, building, and growing through data and technology.",
  focusLine: "Machine Learning • MLOps • Data Engineering",
  footerLine: "Data Science • Machine Learning • Data Engineering",
  intro:
    "I am an AI & Machine Learning Engineer specializing in end-to-end ML pipelines, automated data workflows, and scalable intelligent applications. From data extraction and feature engineering to model deployment and monitoring, I build production-ready systems backed by rigorous experimentation.",
  bio: [
    "I’m Aprilia Melani (Lia), an AI & Machine Learning Engineer specializing in end-to-end machine learning pipelines, data engineering, and MLOps. Rather than treating models as isolated experiments, I focus on the full lifecycle—from automated data extraction and feature engineering to model optimization, evaluation, and deployment.",
    "My work centres on Machine Learning, MLOps, Data Engineering, and Data Science. I enjoy building data-driven solutions, developing machine learning pipelines, and transforming raw data into meaningful insights.",
  ],
  focusAreas: [
    "Machine Learning",
    "MLOps",
    "Data Engineering",
    "Data Science",
    "Computer Vision",
    "Recommendation Systems",
  ],
  careerInterests: [
    "Machine Learning Engineering",
    "MLOps",
    "Data Engineering",
    "Data Science",
    "Computer Vision",
    "Recommendation Systems",
  ],
  strengths: [
    "A genuine passion for data and intelligent systems",
    "Building data-driven solutions end to end",
    "Turning raw data into meaningful insights",
    "Always learning, building, and growing",
  ],
  education: {
    university: "Universitas Dinamika Bangsa",
    degree: "Bachelor's Degree in Informatics Engineering",
    faculty: "Faculty of Computer Science",
    gpa: "3.87/4.00",
    /** University logo shown in the Education card; `null` shows a graduation cap. */
    logoUrl: universityLogo.url as string | null,
  },

  /** Import a photo from src/assets/profile/ and put its URL here. */
  photoUrl: portrait.url as string | null,
  /** Put the PDF in public/cv/ and set e.g. "/cv/aprilia-melani-cv.pdf". */
  cvUrl: null as string | null,

  email: "apriliaamelani@gmail.com" as string | null,
  github: "https://github.com/apriliaaamelani" as string | null,
  linkedin: "https://www.linkedin.com/in/aprilia-melani-9698a8324/" as string | null,
};

export type Profile = typeof profile;
