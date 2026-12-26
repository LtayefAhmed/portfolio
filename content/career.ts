import type { SourceId } from "./sources";

export type Role = {
  org: string;
  role: string;
  place: string;
  dates: string;
  intro?: string;
  points: string[];
  stack: string[];
  source: SourceId;
  image?: { src: string; alt: string };
};

export const experience: Role[] = [
  {
    org: "Inetum Tunisie",
    role: "AI engineering intern",
    place: "Tunis",
    dates: "2 July – 2 September 2026",
    intro: "The internship I won at the AI Night Challenge. I built SmartTender AI into a working platform.",
    points: [
      "Monitoring of public procurement portals, matching of consultants to each tender, and a response package: tailored CVs, a compliance matrix and a proposal.",
      "Local semantic matching with multilingual ONNX embeddings and Qdrant.",
      "An autonomous prospect-research agent where every generated fact cites its source.",
      "854 automated tests and an audit log on the internship codebase.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Celery", "Redis", "MinIO", "Qdrant", "ONNX", "RAG", "React", "TypeScript", "Docker"],
    source: "cv",
    image: { src: "/img/projects/smarttender-art.webp", alt: "" },
  },
  {
    org: "Taoufik Hospitals Group",
    role: "Cybersecurity intern",
    place: "",
    dates: "July 2025",
    points: [
      "A web application for network scanning built on Nmap.",
      "Automated network auditing.",
    ],
    stack: ["Python", "Flask", "Nmap"],
    source: "cv",
    image: { src: "/img/projects/taoufik-security.webp", alt: "" },
  },
];

export const education = [
  {
    school: "ENICarthage, National Engineering School of Carthage",
    degree: "Computer engineering, AI specialisation",
    dates: "2024 – 2027",
  },
  {
    school: "ESSTHS, Sousse",
    degree: "Preparatory cycle, mathematics and physics",
    dates: "2022 – 2024",
  },
];

export type Award = {
  rank: string;
  event: string;
  date: string;
  project: string;
  detail: string;
  source: SourceId;
  photo?: { src: string; alt: string };
  /** Other photos from the same event, shown on hover. Alt texts are in the dictionaries. */
  more?: string[];
};

// My first hackathon, unranked: it opens the results strip.
export const firstHackathon = { photo: "/img/hackathon-table.webp", source: "trading-date" as SourceId };

export const awards: Award[] = [
  {
    rank: "1st",
    event: "AI Night Challenge, 5th edition",
    date: "27–28 February 2026",
    project: "SmartTender AI",
    detail: "Inetum's challenge on automating the tendering process. Team TRIBots. The prize was the internship.",
    source: "ainight-certificate",
    photo: {
      src: "/img/ainight-stage.webp",
      alt: "Ahmed receiving the AI Night Challenge winning team award on stage, with teammates and the organisers",
    },
    more: ["/img/ainight-trophy.webp", "/img/ainight-coding.webp", "/img/ainight-pair.webp", "/img/ainight-venue.webp"],
  },
  {
    rank: "1st",
    event: "CodeItUp 6.0",
    date: "April 2026",
    project: "Sandy Lab",
    detail: "Organised by the IEEE ISET Bizerte student branch. Team Mch Faza.",
    source: "codeitup-prize",
    photo: {
      src: "/img/codeitup-team.webp",
      alt: "Ahmed and two teammates holding the CodeItUp 6.0 first winner prize board",
    },
    more: ["/img/codeitup-prize.webp"],
  },
  {
    rank: "4th",
    event: "IEEE TSYP14",
    date: "2026",
    project: "TrustWatt",
    detail: "EnergyMind Tunisia challenge. The TrustWatt paper also won the Best Paper Award.",
    source: "honors",
    photo: {
      src: "/img/tsyp-team.webp",
      alt: "Ahmed and two teammates in front of the Medina Conference Center at TSYP14, one of them holding the Best Paper Award certificate",
    },
  },
  {
    rank: "5th",
    event: "Orange AI Hackathon, TSYP 2026",
    date: "2026",
    project: "CX PULSE",
    detail: "Built in 22 hours with team Borntowin.",
    source: "cxpulse-readme",
    photo: {
      src: "/img/orange-table.webp",
      alt: "Ahmed and three teammates at their table in the Orange AI Hackathon hall",
    },
    more: ["/img/orange-pair.webp"],
  },
];

export type Step = { date: string; text: string; source?: SourceId };

export const journey: Step[] = [
  { date: "February 2026", text: "IHEC CodeLab, my first hackathon: a trading assistant for the Tunis Stock Exchange.", source: "trading-date" },
  { date: "Two weeks later", text: "GODS at ENSI: ESG narrative classification on Kaggle.", source: "esg-date" },
  { date: "27–28 February 2026", text: "AI Night Challenge: first place, and an internship at Inetum.", source: "ainight-certificate" },
  { date: "April 2026", text: "CodeItUp 6.0: first place with Sandy Lab.", source: "codeitup-date" },
  { date: "TSYP 2026", text: "4th at IEEE TSYP14 with TrustWatt, and the Best Paper Award for its paper.", source: "tsyp-best-paper" },
  { date: "TSYP 2026", text: "5th at the Orange AI Hackathon with CX PULSE, built in 22 hours.", source: "cxpulse-readme" },
];
