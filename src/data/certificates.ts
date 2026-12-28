import certificate0 from "@/assets/certificates/Cert139194432906_page-0001.jpg";
import certificate1 from "@/assets/certificates/Screenshot 2026-12-28 183306.png";
import certificate2 from "@/assets/certificates/Sertifikat AWS AI Academy - Aprilia Melani.png";
import certificate3 from "@/assets/certificates/1792027082630.jpg";
import certificate4 from "@/assets/certificates/univ1_200_page-0001.jpg";

/** Certificates. Add the image to src/assets/certificates/ and set imageUrl. */
export type Certificate = {
  name: string;
  issuer: string | null;
  date: string | null;
  imageUrl: string | null;
  credentialUrl: string | null;
};

export const certificates: Certificate[] = [
  {
    name: "IT Specialist: Artificial Intelligence",
    issuer: "Certiport",
    date: "February 2025",
    imageUrl: certificate0,
    credentialUrl: null,
  },
  {
    name: "Coding Camp",
    issuer: "Coding Camp Powered by DBS Foundation",
    date: "July 2025",
    imageUrl: certificate1,
    credentialUrl: null,
  },
  {
    name: "AWS AI Academy",
    issuer: "AWS AI Academy",
    date: "August 2026",
    imageUrl: certificate2,
    credentialUrl: null,
  },
  {
    name: "Microsoft Elevate Training Center",
    issuer: "Microsoft Elevate Training Center",
    date: "September 2026",
    imageUrl: certificate3,
    credentialUrl: null,
  },
  {
    name: "English for Business Communication",
    issuer: "The British Institute",
    date: "June 2025",
    imageUrl: certificate4,
    credentialUrl: null,
  },
];
