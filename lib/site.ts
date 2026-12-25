export const site = {
  name: "Ahmed Ltayef",
  title: "Ahmed Ltayef, AI engineering student",
  tagline: "AI that shows its work.",
  description:
    "I build AI systems that cite their sources, know when they are unsure, and ask a person before they act. Computer engineering student at ENICarthage, Tunis. Open to a PFE in February 2027.",
  // On Vercel the production domain is known at build time; NEXT_PUBLIC_SITE_URL overrides it.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "ahmedltayef8@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahmed-ltayef/",
  github: "https://github.com/LtayefAhmed",
  cv: { en: "/cv/ahmed-ltayef-cv-en.pdf", fr: "/cv/ahmed-ltayef-cv-fr.pdf" },
} as const;
