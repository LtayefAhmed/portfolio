import type { State } from "./projects";

// Architecture diagrams drawn from each repository's README. Coordinates are in a 1000 × 500 box.
export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  state?: State;
  kind?: "store" | "group";
};

export type DiagramEdge = { from: string; to: string; label?: string; dashed?: boolean };

export type Diagram = { title: string; nodes: DiagramNode[]; edges: DiagramEdge[] };

export const diagrams: Record<string, Diagram> = {
  trustwatt: {
    title: "TrustWatt architecture",
    nodes: [
      { id: "meters", x: 40, y: 218, w: 160, h: 64, label: "Smart meters", sub: "simulated homes" },
      { id: "ml", x: 40, y: 50, w: 160, h: 64, label: "MLflow, Grafana", sub: "models, monitoring" },
      { id: "node", x: 250, y: 210, w: 190, h: 80, label: "trust-node", sub: "FastAPI, one per site" },
      { id: "tsdb", x: 250, y: 380, w: 190, h: 64, label: "TimescaleDB", kind: "store" },
      { id: "record", x: 500, y: 50, w: 210, h: 64, label: "Sealed record", sub: "hash-chained log", state: "record" },
      { id: "decide", x: 500, y: 210, w: 210, h: 80, label: "Cause and confidence", sub: "physics, rules, EBM", state: "verified" },
      { id: "human", x: 500, y: 380, w: 210, h: 64, label: "A person decides", sub: "when it is not sure", state: "human" },
      { id: "broker", x: 250, y: 50, w: 190, h: 64, label: "Shared learning", sub: "broker between sites" },
      { id: "console", x: 770, y: 210, w: 190, h: 80, label: "Console", sub: "React, via APISIX" },
      { id: "kc", x: 770, y: 380, w: 190, h: 64, label: "Keycloak", sub: "sign-in" },
    ],
    edges: [
      { from: "meters", to: "node", label: "MQTT" },
      { from: "node", to: "tsdb" },
      { from: "node", to: "ml", dashed: true },
      { from: "node", to: "decide" },
      { from: "decide", to: "record" },
      { from: "decide", to: "human", label: "not sure" },
      { from: "decide", to: "console" },
      { from: "node", to: "broker", label: "gRPC", dashed: true },
      { from: "kc", to: "console", dashed: true },
    ],
  },
  "cx-pulse": {
    title: "CX PULSE architecture",
    nodes: [
      { id: "s3", x: 40, y: 50, w: 200, h: 72, label: "Competition data", sub: "S3, never leaves AWS", kind: "store" },
      { id: "build", x: 40, y: 210, w: 200, h: 72, label: "build/*.py", sub: "DuckDB, pandas, LightGBM" },
      { id: "parquet", x: 40, y: 370, w: 200, h: 72, label: "Derived tables", sub: "Parquet", kind: "store" },
      { id: "api", x: 310, y: 370, w: 200, h: 72, label: "FastAPI + DuckDB", sub: "scores and tools" },
      { id: "agent", x: 310, y: 160, w: 200, h: 80, label: "AI agent", sub: "Bedrock, tool calls" },
      { id: "check", x: 580, y: 160, w: 200, h: 80, label: "Number check", sub: "drops what no tool returned", state: "verified" },
      { id: "web", x: 580, y: 370, w: 200, h: 72, label: "Web app", sub: "React, Three.js, MapLibre" },
      { id: "teams", x: 840, y: 270, w: 130, h: 72, label: "Four teams", sub: "one screen" },
    ],
    edges: [
      { from: "s3", to: "build" },
      { from: "build", to: "parquet" },
      { from: "parquet", to: "api" },
      { from: "api", to: "agent", label: "tool calls" },
      { from: "agent", to: "check", label: "answer" },
      { from: "check", to: "web" },
      { from: "api", to: "web", label: "scores" },
      { from: "web", to: "teams" },
    ],
  },
  smarttender: {
    title: "SmartTender AI architecture",
    nodes: [
      { id: "tuneps", x: 40, y: 50, w: 170, h: 60, label: "TUNEPS crawler" },
      { id: "j360", x: 40, y: 140, w: 170, h: 60, label: "J360 crawler" },
      { id: "dedup", x: 270, y: 95, w: 180, h: 60, label: "Deduplication" },
      { id: "ocr", x: 510, y: 88, w: 190, h: 74, label: "Document extraction", sub: "OCR" },
      { id: "score", x: 760, y: 88, w: 200, h: 74, label: "Explainable score", sub: "and notifications", state: "verified" },
      { id: "store", x: 390, y: 228, w: 250, h: 52, label: "PostgreSQL, Redis, MinIO", kind: "store" },
      { id: "cvs", x: 40, y: 340, w: 170, h: 70, label: "Consultant CVs" },
      { id: "passages", x: 270, y: 340, w: 180, h: 70, label: "Passages", sub: "multilingual embeddings" },
      { id: "qdrant", x: 510, y: 340, w: 190, h: 70, label: "Qdrant", sub: "vector index", kind: "store" },
      { id: "hybrid", x: 760, y: 334, w: 200, h: 82, label: "Hybrid match", sub: "evidence per profile", state: "verified" },
    ],
    edges: [
      { from: "tuneps", to: "dedup" },
      { from: "j360", to: "dedup" },
      { from: "dedup", to: "ocr" },
      { from: "ocr", to: "score" },
      { from: "ocr", to: "store", dashed: true },
      { from: "cvs", to: "passages" },
      { from: "passages", to: "qdrant" },
      { from: "qdrant", to: "hybrid" },
      { from: "score", to: "hybrid", label: "requirements" },
    ],
  },
  "sandy-lab": {
    title: "Sandy Lab architecture",
    nodes: [
      { id: "team", x: 40, y: 200, w: 160, h: 72, label: "Lab team", sub: "React web app" },
      { id: "api", x: 250, y: 200, w: 170, h: 72, label: "FastAPI", sub: "JWT sign-in" },
      { id: "planner", x: 470, y: 200, w: 180, h: 72, label: "Planner agent", sub: "plans and delegates" },
      { id: "research", x: 730, y: 40, w: 230, h: 64, label: "Research agent", sub: "web search" },
      { id: "db", x: 730, y: 260, w: 230, h: 64, label: "Database agent", sub: "PostgreSQL tools" },
      { id: "inventory", x: 730, y: 140, w: 230, h: 64, label: "Inventory agent", sub: "stock and transactions" },
      { id: "approve", x: 730, y: 392, w: 230, h: 72, label: "Human approval", sub: "sensitive actions", state: "human" },
      { id: "pg", x: 470, y: 392, w: 180, h: 72, label: "PostgreSQL", sub: "business data", kind: "store" },
      { id: "log", x: 250, y: 392, w: 170, h: 72, label: "Audit trail", sub: "every agent action", state: "record" },
    ],
    edges: [
      { from: "team", to: "api" },
      { from: "api", to: "planner" },
      { from: "planner", to: "research" },
      { from: "planner", to: "db" },
      { from: "planner", to: "inventory" },
      { from: "db", to: "approve", label: "proposal" },
      { from: "approve", to: "pg" },
      { from: "pg", to: "log", dashed: true },
    ],
  },
  "had-connect": {
    title: "HAD Connect architecture",
    nodes: [
      { id: "web", x: 40, y: 210, w: 150, h: 64, label: "Web client", sub: "React" },
      { id: "kc", x: 40, y: 380, w: 150, h: 64, label: "Keycloak", sub: "OIDC" },
      { id: "kong", x: 240, y: 210, w: 150, h: 64, label: "Kong", sub: "gateway" },
      { id: "consul", x: 240, y: 380, w: 150, h: 64, label: "Consul", sub: "registry, DNS" },
      { id: "cnam", x: 460, y: 34, w: 200, h: 58, label: "cnam-soap", sub: "SOAP, Java" },
      { id: "care", x: 460, y: 122, w: 200, h: 58, label: "care-portal", sub: "REST, Python" },
      { id: "ward", x: 460, y: 298, w: 200, h: 58, label: "ward-command", sub: "GraphQL, TypeScript" },
      { id: "orch", x: 460, y: 210, w: 200, h: 58, label: "orchestrator", sub: "REST, Python" },
      { id: "sim", x: 460, y: 386, w: 200, h: 58, label: "device-simulator", sub: "Go" },
      { id: "tel", x: 740, y: 330, w: 220, h: 68, label: "telemetry", sub: "gRPC, Go, NEWS2" },
      { id: "ladder", x: 740, y: 150, w: 220, h: 80, label: "Escalation ladder", sub: "nurse, visit, ambulance", state: "human" },
    ],
    edges: [
      { from: "web", to: "kong", label: "JWT" },
      { from: "kc", to: "web", dashed: true },
      { from: "kong", to: "consul", dashed: true },
      { from: "kong", to: "cnam" },
      { from: "kong", to: "care" },
      { from: "kong", to: "ward" },
      { from: "kong", to: "orch" },
      { from: "kong", to: "sim" },
      { from: "ward", to: "tel" },
      { from: "sim", to: "tel", label: "vitals" },
      { from: "orch", to: "ladder" },
    ],
  },
  esg: {
    title: "ESG classification pipeline",
    nodes: [
      { id: "train", x: 230, y: 60, w: 560, h: 76, label: "Training", sub: "stratified 5-fold CV, layer-wise LR decay, weighted BCE, AWP", kind: "group" },
      { id: "text", x: 40, y: 220, w: 130, h: 64, label: "Text" },
      { id: "deberta", x: 230, y: 220, w: 170, h: 64, label: "DeBERTa-v3", sub: "base" },
      { id: "pool", x: 450, y: 220, w: 150, h: 64, label: "Mean pooling" },
      { id: "head", x: 650, y: 220, w: 140, h: 64, label: "Linear head", sub: "4 outputs" },
      { id: "thr", x: 830, y: 212, w: 140, h: 80, label: "Thresholds", sub: "one per label", state: "uncertain" },
      { id: "labels", x: 790, y: 380, w: 180, h: 64, label: "E, S, G, non-ESG", sub: "multi-label" },
    ],
    edges: [
      { from: "text", to: "deberta" },
      { from: "deberta", to: "pool" },
      { from: "pool", to: "head" },
      { from: "head", to: "thr" },
      { from: "thr", to: "labels" },
      { from: "train", to: "deberta", dashed: true },
    ],
  },
};
