// Every string on the home page, in English. The French version in fr.ts has the same shape; it is
// served at /fr but kept out of search until it has been reviewed (frReviewed in lib/i18n.ts).
import type { SourceId } from "../sources";
import type { State } from "../projects";

export type CardCopy = {
  slug: string;
  question: string;
  line: string;
  badge?: { rank?: string; text: string; source: SourceId };
  stack: string[];
};

export const en = {
  lang: "en",
  skip: "Skip to content",
  meta: {
    title: "Ahmed Ltayef, AI engineering student",
    description:
      "I build AI systems that cite their sources, know when they are unsure, and ask a person before they act. Computer engineering student at ENICarthage, Tunis. Open to a PFE in February 2027.",
  },
  intro: { hint: { click: "Click the glass to enter", tap: "Tap the glass to enter" } },
  gallery: { open: "Open photo", close: "Close", prev: "Previous photo", next: "Next photo", of: "of" },
  nav: {
    label: "Sections",
    home: "Back to the top",
    items: [
      { id: "work", label: "Work" },
      { id: "how", label: "How I build" },
      { id: "skills", label: "Skills" },
      { id: "journey", label: "Journey" },
      { id: "about", label: "About" },
      { id: "contact", label: "Contact" },
    ],
    cv: "CV",
    cvLabel: "Download my CV (PDF, English)",
    menu: { label: "Menu", open: "Open the menu", close: "Close the menu" },
    theme: { light: "Switch to the light theme", dark: "Switch to the dark theme" },
    sound: { on: "Turn sounds on", off: "Turn sounds off" },
    switch: { href: "/fr", lang: "fr", short: "FR", label: "Version française" },
  },
  hero: {
    status: "Open to a PFE · Feb 2027",
    tagline: "AI that shows its work.",
    role: "AI engineering student · ENICarthage, Tunis",
    work: "See my work",
    cv: "CV (PDF)",
    cue: "Look inside",
    photoAlt: "Me standing, hands in my pockets",
  },
  how: {
    title: "How I build",
    line: "Most AI is a black box. I build glass boxes: every step can be checked.",
    seen: "Seen in",
    and: "and",
    rules: [
      { state: "verified", title: "Cite the source", text: "No evidence, no number.", example: "Every match in SmartTender shows the CV passages that justify it.", seen: ["smarttender", "cx-pulse"] },
      { state: "uncertain", title: "Say when unsure", text: "Confidence is shown, and a weak signal is called weak.", example: "TrustWatt gives every cause a calibrated confidence, and says so when the evidence is not enough.", seen: ["trustwatt", "cx-pulse"] },
      { state: "human", title: "Ask before acting", text: "Changes that matter wait for a person.", example: "In Sandy Lab, a database change an agent proposes waits for a person to approve it.", seen: ["sandy-lab", "had-connect"] },
      { state: "record", title: "Keep a record", text: "Decisions are logged, so they can be checked later.", example: "TrustWatt writes every decision to a hash-chained log that anyone can verify.", seen: ["trustwatt", "sandy-lab"] },
    ] as { state: State; title: string; text: string; example: string; seen: string[] }[],
  },
  work: {
    trackLabel: "Six projects, one card each",
    title: "Selected work",
    line: "Six problems. Each card starts with the question it answers.",
    prev: "Previous project",
    next: "Next project",
    of: "of",
    caseStudy: "Case study",
    lensHint: "Hover to see inside",
    lensHintTouch: "See inside",
    lensClose: "Show the screen",
    more: "Also built",
    cards: [
      {
        slug: "trustwatt",
        question: "Is it the grid, the meter, or a person?",
        line: "For every strange smart-meter reading: the cause, how sure it is, and who should act.",
        badge: { rank: "4", text: "4th at IEEE TSYP14 · Best Paper Award", source: "tsyp-best-paper" },
        stack: ["LightGBM", "EBM", "SHAP", "FastAPI", "Three.js"],
      },
      {
        slug: "smarttender",
        question: "Can a tender match show its evidence?",
        line: "Matches public tenders with consultant profiles, with the evidence behind every match.",
        badge: { rank: "1", text: "1st at the AI Night Challenge", source: "ainight-certificate" },
        stack: ["FastAPI", "Qdrant", "Celery", "React"],
      },
      {
        slug: "cx-pulse",
        question: "How do you stop an AI from inventing numbers?",
        line: "Churn, complaints and network quality on one map. Numbers no tool returned are removed.",
        badge: { rank: "5", text: "5th at the Orange AI Hackathon", source: "cxpulse-readme" },
        stack: ["DuckDB", "LightGBM", "Bedrock", "deck.gl"],
      },
      {
        slug: "sandy-lab",
        question: "Should an agent write to your database without asking?",
        line: "A research lab platform. My part: the agents, whose database changes wait for approval.",
        badge: { rank: "1", text: "1st at CodeItUp 6.0", source: "codeitup-prize" },
        stack: ["LangChain", "FastAPI", "PostgreSQL"],
      },
      {
        slug: "had-connect",
        question: "Who answers when the first line can't?",
        line: "A virtual ward that escalates from nurse to ambulance until someone acknowledges.",
        stack: ["gRPC", "GraphQL", "SOAP", "Kong"],
      },
      {
        slug: "esg",
        question: "One threshold for every label?",
        line: "ESG narrative classification with DeBERTa-v3 and a tuned threshold per label.",
        badge: { text: "Macro F1 0.83 → ~0.88", source: "esg-readme" },
        stack: ["PyTorch", "DeBERTa-v3"],
      },
    ] as CardCopy[],
  },
  skills: {
    internship: "{org} internship",
    title: "Inside the box",
    line: "Four layers. Pick a skill to see where I used it.",
    layers: ["AI and machine learning", "Back end", "Front end", "Platform"],
    usedIn: "Where I used",
    none: "Not in a listed project yet",
    pick: "Pick a skill",
  },
  journey: {
    prev: "Previous card",
    next: "Next card",
    trackLabel: "Internships and results",
    moreLabel: "Show {n} more photos from {event}",
    start: {
      label: "First hackathon",
      event: "IHEC CodeLab",
      date: "February 2026",
      text: "A trading assistant for the Tunis Stock Exchange. Two weeks later: GODS at ENSI.",
      alt: "Me and my teammates at our laptops at IHEC CodeLab",
    },
    awards: [
      {
        rank: "1st",
        event: "AI Night Challenge, 5th edition",
        date: "27–28 February 2026",
        alt: "Me receiving the AI Night Challenge winning team award on stage, with my teammates and the organisers",
        more: [
          "The AI Night Challenge winning-team trophy next to my certificate of achievement",
          "Me coding at my laptop during the AI Night Challenge",
          "Me and a teammate working at our laptops during the AI Night Challenge",
          "The AI Night Challenge hall, with the stage and the teams' tables",
        ],
      },
      {
        rank: "1st",
        event: "CodeItUp 6.0",
        date: "April 2026",
        alt: "Me and two teammates holding the CodeItUp 6.0 first winner prize board",
        more: ["The CodeItUp 6.0 first winner prize board, made out to team Mch Faza"],
      },
      {
        rank: "4th",
        event: "IEEE TSYP14",
        date: "2026",
        alt: "Me and two teammates in front of the Medina Conference Center at TSYP14, one of us holding the Best Paper Award certificate",
        more: [],
      },
      {
        rank: "5th",
        event: "Orange AI Hackathon, TSYP 2026",
        date: "2026",
        alt: "Me and three teammates at our table in the Orange AI Hackathon hall",
        more: ["Me and two teammates in our team caps, taking a selfie at the Orange AI Hackathon"],
      },
    ],
    title: "Journey",
    line: "Two internships and four ranked results, starting with two hackathons in two weeks.",
    internships: "Internships",
    results: "Results",
    roles: [
      { org: "Inetum Tunisie", role: "AI engineering intern", dates: "Jul–Sep 2026", text: "Turned SmartTender AI into a working platform, with 854 automated tests." , shotAlt: "Illustration: tender requirements matched to ranked profiles, each with its evidence" },
      { org: "Taoufik Hospitals Group", role: "Cybersecurity intern", dates: "Jul 2025", text: "A network scanning web app built on Nmap." , shotAlt: "Illustration: a network audit with a shield, open ports listed by risk" },
    ],
  },
  about: {
    title: "About",
    lines: [
      "Final-year computer engineering student at ENICarthage, specialising in AI.",
      "Member of the IEEE ENICarthage student branch, which took me to TSYP and CSTAM. I play sport.",
    ],
    languages: "Languages",
    certifications: "Certifications",
    snap: {
      alt: "Me holding my laptop, the IEEEXtreme contest open on the screen",
      caption: "IEEEXtreme, IEEE's 24-hour programming contest.",
    },
    photoAlt: "Me standing with my arms crossed",
  },
  contact: {
    title: "Open to a PFE, February 2027",
    line: "On autonomous AI agents, business process automation or securing the software lifecycle.",
    copy: "Copy email",
    copied: "Copied",
    stamp: "Verified · copied",
    cvEn: "CV in English",
    cvFr: "CV in French",
    photoAlt: "Me holding a laptop",
  },
  footer: {
    sources: "Sources",
    sourcesLine: "Every number, ranking and date on this site links to one of these.",
    rights: "© 2026 Ahmed Ltayef. Code under the MIT licence.",
  },
};

export type Dict = typeof en;
