export const about = {
  paragraphs: [
    "I am a final-year computer engineering student at ENICarthage in Tunis, specialising in AI. I like problems where an AI system has to produce a result someone can check, not only one that sounds right.",
    "Outside the code I am a member of the IEEE ENICarthage student branch, which took me to TSYP and CSTAM, and I play sport.",
  ],
  languages: [
    { name: "Arabic", level: "native" },
    { name: "French", level: "B2" },
    { name: "English", level: "B2" },
  ],
  pfe: "I am looking for a final-year project (PFE) starting February 2027, on autonomous AI agents, business process automation or securing the software lifecycle.",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI and machine learning",
    items: ["PyTorch", "Transformers", "scikit-learn", "LightGBM", "SHAP", "LangChain", "LangGraph", "RAG", "Qdrant", "ONNX"],
  },
  {
    group: "Back end",
    items: ["Python", "FastAPI", "Java", "Spring Boot", "Go", "gRPC", "GraphQL", "PostgreSQL", "DuckDB", "Redis", "Celery"],
  },
  {
    group: "Front end",
    items: ["TypeScript", "React", "Three.js", "Tailwind CSS", "MapLibre"],
  },
  {
    group: "Platform",
    items: ["Docker", "Kubernetes", "Kong", "Keycloak", "Consul", "Prometheus", "Grafana", "GitHub Actions", "Linux"],
  },
];

export const certifications: { name: string; issuer: string; year?: string }[] = [
  { name: "Fundamentals of Deep Learning", issuer: "NVIDIA Deep Learning Institute", year: "2026" },
  { name: "Generative AI with Diffusion Models", issuer: "NVIDIA Deep Learning Institute", year: "2026" },
  { name: "Cloud Foundations", issuer: "AWS Academy", year: "2026" },
  { name: "AI Fundamentals", issuer: "IBM SkillsBuild", year: "2026" },
  { name: "Build a computer vision app with Azure Cognitive Services", issuer: "Microsoft Azure" },
  { name: "Switching, Routing and Wireless Essentials", issuer: "Cisco", year: "2026" },
  { name: "Introduction to Networks", issuer: "Cisco", year: "2025" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco", year: "2025" },
  { name: "Scientific Computing with Python", issuer: "freeCodeCamp" },
];
