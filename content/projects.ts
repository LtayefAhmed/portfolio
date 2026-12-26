import type { SourceId } from "./sources";

export type State = "verified" | "uncertain" | "human" | "record";

export type Fact = {
  value: string;
  label: string;
  source: SourceId;
  state?: State;
};

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  context: string;
  result?: string;
  pitch: string;
  principle: { state: State; text: string; source: SourceId };
  points: string[];
  facts: Fact[];
  note?: string;
  team?: string;
  stack: string[];
  links: Link[];
  image?: { src: string; alt: string; width: number; height: number };
  video?: { webm: string; mp4: string; poster: string; label: string };
};

const gh = "https://github.com/LtayefAhmed";

export const featured: Project[] = [
  {
    slug: "trustwatt",
    title: "TrustWatt",
    context: "IEEE TSYP14, 2026, EnergyMind Tunisia challenge",
    result: "4th place, Best Paper Award",
    pitch:
      "For every unusual smart-meter reading, TrustWatt says what caused it, how sure it is, why, and who should act.",
    principle: {
      state: "human",
      text: "When the evidence is not enough, it says so and a person decides.",
      source: "trustwatt-results",
    },
    points: [
      "Checks each unusual reading against the physics of the neighbourhood: energy balance at the transformer, voltage along the feeder, neighbours that should agree.",
      "Returns a cause (grid event, equipment fault, data problem or possible falsification), a calibrated confidence, a reason in English, French or Arabic, and the team that should act.",
      "No customer is labelled a thief on a single signal. Every decision is written to a hash-chained log that anyone can verify.",
    ],
    facts: [
      {
        value: "0.973",
        label: "recall on medium and high severity incidents, holdout years (target 0.90)",
        source: "trustwatt-results",
        state: "verified",
      },
      {
        value: "0.964",
        label: "the same recall on blind years",
        source: "trustwatt-results",
        state: "verified",
      },
    ],
    note: "Runs on a simulated Tunisian low-voltage neighbourhood of 55 homes. No real customer data.",
    team: "Team project",
    stack: ["Python", "LightGBM", "EBM", "SHAP", "FastAPI", "gRPC", "MQTT", "TimescaleDB", "React", "Three.js", "Tailwind CSS", "Keycloak", "Prometheus", "Grafana", "GitHub Actions"],
    links: [
      { label: "Repository", href: `${gh}/trustwatt` },
      { label: "Demo video", href: "https://drive.google.com/file/d/17SZ9mpM6vSFN82uWrbaZ4lgRQeG-fMMa/view?usp=sharing" },
    ],
    video: {
      webm: "/video/trustwatt.webm",
      mp4: "/video/trustwatt.mp4",
      poster: "/video/trustwatt-poster.webp",
      label: "TrustWatt demo: the 3D simulated neighbourhood and the operator overview, on simulated data",
    },
    image: {
      src: "/img/projects/trustwatt.webp",
      alt: "TrustWatt console showing a case card with a cause, a confidence and the team that should act, on simulated data",
      width: 1000,
      height: 500,
    },
  },
  {
    slug: "smarttender",
    title: "SmartTender AI",
    context: "Inetum AI Night Challenge 2026, then my internship at Inetum",
    result: "1st place",
    pitch:
      "Finds public tenders that fit Inetum Tunisia and matches them with consultant profiles, showing the evidence behind every match.",
    principle: {
      state: "verified",
      text: "Every match comes with the passages of the CV that justify it.",
      source: "smarttender-readme",
    },
    points: [
      "Crawls two procurement portals (TUNEPS and J360), removes duplicates and reads tender documents with OCR.",
      "Splits CVs into passages, indexes them in Qdrant with multilingual embeddings and ranks profiles with a hybrid score that shows its evidence per profile.",
      "Explains every tender score and notifies the people concerned.",
    ],
    facts: [
      {
        value: "1st",
        label: "AI Night Challenge, 5th edition, 27–28 February 2026, team TRIBots",
        source: "ainight-certificate",
        state: "verified",
      },
    ],
    team: "Team project at the hackathon, then built out during my internship",
    stack: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "RAG", "ONNX", "Celery", "Redis", "MinIO", "OCR", "React", "TypeScript", "Docker", "Prometheus", "Grafana"],
    links: [
      { label: "Platform repository", href: `${gh}/SmartTender` },
      { label: "Hackathon repository", href: `${gh}/SmartTender_AI` },
    ],
    image: {
      src: "/img/projects/smarttender-art.webp",
      alt: "Illustration: a tender's requirements linked to three ranked consultant profiles, each match citing its evidence, and the response package",
      width: 1280,
      height: 640,
    },
  },
  {
    slug: "cx-pulse",
    title: "CX PULSE",
    context: "Orange AI Hackathon, TSYP 2026, built in 22 hours",
    result: "5th place",
    pitch:
      "One screen to see where customers suffer, who is about to leave, and what to do first.",
    principle: {
      state: "verified",
      text: "Any number in an AI answer that no tool returned is removed.",
      source: "cxpulse-honest",
    },
    points: [
      "Joins the three hackathon tasks (churn, complaint typology, quality of experience) into one product for four teams.",
      "Every forecast shows its error. When the naive baseline wins, it is kept and the screen says so.",
      "An assistant with four roles, where each role lights up only when its tool is really called, with the full trace.",
    ],
    facts: [
      {
        value: "0.6818",
        label: "Pearson correlation of the QoE score, public leaderboard",
        source: "cxpulse-scores",
        state: "verified",
      },
      {
        value: "0.5663",
        label: "churn PR-AUC, public leaderboard",
        source: "cxpulse-scores",
        state: "verified",
      },
    ],
    note: "The competition data is confidential and is not in the repository. The app runs on generated fictional data.",
    team: "Team Borntowin",
    stack: ["Python", "DuckDB", "LightGBM", "FastAPI", "Amazon Bedrock", "React", "Three.js", "MapLibre", "deck.gl"],
    links: [
      { label: "Repository", href: `${gh}/cx-pulse` },
      { label: "Demo video", href: "https://drive.google.com/file/d/1lb6m6FDKjp4NeIkOwgco-WZK1u1FHKuA/view?usp=sharing" },
    ],
    image: {
      src: "/img/projects/cx-pulse.webp",
      alt: "CX PULSE 3D map of Tunisia with network scores, running on fictional data",
      width: 1000,
      height: 500,
    },
  },
  {
    slug: "sandy-lab",
    title: "Sandy Lab",
    context: "CodeItUp 6.0, April 2026",
    result: "1st place",
    pitch:
      "An operations platform for a research lab, with an assistant that plans, researches and proposes database changes for a person to approve.",
    principle: {
      state: "human",
      text: "Sensitive database actions proposed by an agent wait for explicit approval.",
      source: "sandy-team",
    },
    points: [
      "The team built one platform for projects, inventory, experiments and events: a React front end, a FastAPI back end with JWT sign-in, and PostgreSQL.",
      "My part was the multi-agent system: a planner that hands work to research, database and inventory sub-agents, built with LangChain deep agents, Tavily web search and PostgreSQL tools.",
      "Every agent interaction and orchestration trace is logged for audit.",
    ],
    facts: [
      {
        value: "1st",
        label: "CodeItUp 6.0, IEEE ISET Bizerte student branch",
        source: "codeitup-prize",
        state: "verified",
      },
    ],
    team: "Team project. My part: the multi-agent system",
    stack: ["Python", "LangChain", "LangGraph", "FastAPI", "PostgreSQL", "React", "JWT"],
    links: [
      { label: "Team repository", href: "https://github.com/nermine-ouada/mch-faza-code-it-up-6.0" },
      { label: "My agents repository", href: `${gh}/deepagent` },
    ],
  },
  {
    slug: "had-connect",
    title: "HAD Connect",
    context: "ENICarthage, Service Oriented Computing course",
    pitch:
      "A virtual ward for patients recovering at home: devices stream vital signs, the platform scores them and escalates when a patient gets worse.",
    principle: {
      state: "human",
      text: "An alert climbs from the nurse to an urgent home visit to an ambulance until someone acknowledges it.",
      source: "had-readme",
    },
    points: [
      "Four core services, each owning one protocol: SOAP for insurance coverage, REST for care records, GraphQL for the ward board, gRPC for vital-sign streams.",
      "Computes the NEWS2 early-warning score and keeps a replayable alert stream.",
      "Emergency care never waits for billing: if the coverage check is slow, the ambulance still leaves.",
    ],
    facts: [],
    stack: ["Python", "Java", "Go", "TypeScript", "Tailwind CSS", "SOAP", "GraphQL", "gRPC", "Kong", "Consul", "Keycloak", "Docker", "Prometheus", "Grafana"],
    links: [{ label: "Repository", href: `${gh}/projetSOC` }],
    image: {
      src: "/img/projects/had-connect.webp",
      alt: "HAD Connect virtual ward board with patient tiles coloured by early-warning score",
      width: 1000,
      height: 500,
    },
  },
  {
    slug: "esg",
    title: "ESG narrative classification",
    context: "GODS at ENSI, Kaggle competition, February 2026",
    pitch:
      "Multi-label classification of environmental, social and governance narratives with DeBERTa-v3.",
    principle: {
      state: "uncertain",
      text: "Each label gets its own decision threshold instead of a fixed 0.5.",
      source: "esg-readme",
    },
    points: [
      "Stratified 5-fold cross-validation for a reliable estimate on unseen text.",
      "Layer-wise learning-rate decay and a weighted BCE loss for the rare labels.",
      "Mean pooling over all tokens instead of the CLS token.",
    ],
    facts: [
      {
        value: "0.83 to ~0.88",
        label: "macro F1, from the baseline to the tuned model",
        source: "esg-readme",
        state: "uncertain",
      },
    ],
    stack: ["Python", "PyTorch", "Transformers", "DeBERTa-v3", "scikit-learn"],
    links: [{ label: "Repository", href: `${gh}/ESG_Narrative_Classification` }],
  },
];

export type SmallProject = {
  title: string;
  context: string;
  text: string;
  stack: string[];
  /** Left out when the repository is private. */
  href?: string;
};

export const more: SmallProject[] = [
  {
    title: "Intelligent trading assistant",
    context: "IHEC CodeLab, February 2026, with Talel Mejri, Eya Ajmi and Issra Akrout",
    text: "Market data, news sentiment and risk profiles combined into buy, sell or hold signals for the Tunis Stock Exchange, with anomaly detection and paper trading.",
    stack: ["FastAPI", "React", "scikit-learn"],
    href: `${gh}/Assistant_Intelligent_trading_bvmt`,
  },
  {
    title: "EasyVote",
    context: "Software engineering module, one-day sprint",
    text: "University voting where hashed vote tokens keep the voter's identity apart from the ballot, with JWT sign-in and email one-time codes.",
    stack: ["Spring Boot", "React", "TypeScript"],
    href: `${gh}/EasyVote`,
  },
  {
    title: "EcoShield AI",
    context: "Smart-city security prototype",
    text: "An LSTM autoencoder flags anomalies in sensor streams and an LSTM forecaster replaces the corrupted values.",
    stack: ["PyTorch", "Streamlit"],
    href: `${gh}/EcoShield_AI`,
  },
  {
    title: "NetGuard",
    context: "Network reconnaissance tool",
    text: "Host discovery over CIDR ranges, port scanning and banner grabbing in one web dashboard.",
    stack: ["Python", "Flask"],
    href: `${gh}/Netguard`,
  },
  {
    title: "Secure mail server",
    context: "Rocky Linux 10",
    text: "Postfix, Dovecot and Roundcube behind TOTP multi-factor sign-in, Fail2ban and firewalld, with a deployment script.",
    stack: ["Linux", "Shell"],
    href: `${gh}/secure-mail-server`,
  },
  {
    title: "DevOps items API",
    context: "DevOps module, team of four (private repository)",
    text: "A small API taken through the full pipeline: CI with tests and security scans, Kubernetes manifests, and Prometheus and Grafana for monitoring. My part was the Kubernetes deployment.",
    stack: ["Docker", "Kubernetes", "GitHub Actions", "Prometheus", "Grafana", "Linux"],
  },
];
