import { profile } from "@/data/profile";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  rawSiteUrl && /^https?:\/\//.test(rawSiteUrl)
    ? rawSiteUrl
    : "https://trinabshan.vercel.app"
).replace(/\/+$/, "");

export const siteMetadata = {
  title: `${profile.name} — AI/ML Architect & Software Developer`,
  description:
    "Portfolio of Trinab Shan S — AI/ML Architect & Software Developer. Explore ongoing systems in medical imaging, secrets infrastructure, institutional security, industrial modeling, and applied cryptography.",
} as const;

export const qrRedirects = {
  linkedin: profile.linkedin,
  github: profile.github,
  card: "/",
  nexera: "/work/nexera",
  verify: "/#achievements",
} as const satisfies Record<string, string>;

export type QrSlug = keyof typeof qrRedirects;
