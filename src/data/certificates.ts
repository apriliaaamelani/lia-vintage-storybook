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
    date: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    name: "Coding Camp",
    issuer: "Coding Camp Powered by DBS Foundation",
    date: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    name: "AWS AI Academy",
    issuer: "AWS AI Academy",
    date: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    name: "Microsoft Elevate Training Center",
    issuer: "Microsoft Elevate Training Center",
    date: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    name: "Academic Competition Achievements",
    issuer: null,
    date: null,
    imageUrl: null,
    credentialUrl: null,
  },
];
