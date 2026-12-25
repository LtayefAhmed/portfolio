// Every number, ranking or date on the site points to one of these entries.
// The order here is the order of the numbered reference list in the footer.

const gh = "https://github.com/LtayefAhmed";

export const sourceList = [
  {
    id: "trustwatt-results",
    label: "TrustWatt README, Results table",
    href: `${gh}/trustwatt#results`,
  },
  {
    id: "trustwatt-sim",
    label: "TrustWatt README, Features: simulated Tunisian neighbourhood",
    href: `${gh}/trustwatt#features`,
  },
  {
    id: "smarttender-readme",
    label: "SmartTender README, modules 1 and 2",
    href: `${gh}/SmartTender#readme`,
  },
  {
    id: "ainight-certificate",
    label: "AI Night Challenge certificate, 5th edition, 27–28 February 2026",
    href: "/img/ainight-trophy.webp",
  },
  {
    id: "smarttender-mvp",
    label: "SmartTender AI hackathon repository",
    href: `${gh}/SmartTender_AI`,
  },
  {
    id: "cxpulse-readme",
    label: "CX PULSE README: 22 hours, team Borntowin, Orange AI Hackathon, TSYP 2026",
    href: `${gh}/cx-pulse#readme`,
  },
  {
    id: "cxpulse-scores",
    label: "CX PULSE README, public leaderboard scores",
    href: `${gh}/cx-pulse#the-solution`,
  },
  {
    id: "cxpulse-honest",
    label: "CX PULSE README, Features: honest by design",
    href: `${gh}/cx-pulse#features`,
  },
  {
    id: "sandy-team",
    label: "Sandy Lab team repository, submitted at CodeItUp 6.0",
    href: "https://github.com/nermine-ouada/mch-faza-code-it-up-6.0",
  },
  {
    id: "sandy-agents",
    label: "Sandy Lab multi-agent system, my repository",
    href: `${gh}/deepagent`,
  },
  {
    id: "codeitup-prize",
    label: "CodeItUp 6.0 first winner prize board",
    href: "/img/codeitup-prize.webp",
  },
  {
    id: "codeitup-date",
    label: "Team repository commit history, 25–26 April 2026",
    href: "https://github.com/nermine-ouada/mch-faza-code-it-up-6.0/commits/main",
  },
  {
    id: "had-readme",
    label: "HAD Connect README, architecture and escalation ladder",
    href: `${gh}/projetSOC#readme`,
  },
  {
    id: "esg-readme",
    label: "ESG Narrative Classification README, Performance",
    href: `${gh}/ESG_Narrative_Classification#-performance`,
  },
  {
    id: "esg-date",
    label: "ESG repository, first commit on 21 February 2026",
    href: `${gh}/ESG_Narrative_Classification/commits/main`,
  },
  {
    id: "trading-date",
    label: "Trading assistant repository, first commit on 8 February 2026",
    href: `${gh}/Assistant_Intelligent_trading_bvmt/commits/main`,
  },
  {
    id: "honors",
    label: "Honors and awards on LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-ltayef/details/honors/",
  },
  {
    id: "cv",
    label: "Experience on LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-ltayef/details/experience/",
  },
  {
    id: "certs",
    label: "Licences and certifications on LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-ltayef/details/certifications/",
  },
  {
    id: "tsyp-best-paper",
    label: "Best Paper Award certificate for the TrustWatt paper, IEEE TSYP14 (photo)",
    href: "/img/tsyp-team.webp",
  },
] as const;

export type SourceId = (typeof sourceList)[number]["id"];

export function sourceNumber(id: SourceId): number {
  return sourceList.findIndex((s) => s.id === id) + 1;
}

export function getSource(id: SourceId) {
  const index = sourceList.findIndex((s) => s.id === id);
  return { ...sourceList[index], n: index + 1 };
}
