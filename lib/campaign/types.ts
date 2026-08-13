export type NodeStateId =
  | "not-ready"
  | "ready"
  | "active"
  | "needs-user"
  | "complete"
  | "stale"
  | "blocked";

export type NodeKind = "major" | "minor";

export interface CampaignNode {
  id: string;
  title: string;
  col: number;
  row: number;
  state: NodeStateId;
  kind: NodeKind;
  artifactLabel: string;
}

export type EdgeKind = "s" | "w" | "b" | "f";

/** [fromId, toId, kind] */
export type CampaignEdge = [string, string, EdgeKind];

export interface StateVisual {
  label: string;
  color: string;
  mark: string;
  bg: string;
  border: string;
}

/** [label, status] for a readiness/relationship input row */
export type InputRow = [string, string];

/** [heading, body] */
export type ArtifactSection = [string, string];

export interface Artifact {
  title: string;
  meta: string;
  status: string;
  from: string;
  supersedes: string;
  decisions: string;
  sections: ArtifactSection[];
  evidence: string[];
}

export interface Readiness {
  label: string;
  tone: string;
  available: string[];
  missing: string[];
  meaning: string;
}

export interface Blocker {
  what: string;
  source: string;
  duration: string;
  proceed: string;
}

export interface StaleInfo {
  changed: string;
  source: string;
  /** [text, targetNodeId] */
  affected: [string, string][];
}

export interface NotReady {
  why: string;
  missing: string[];
  canDo: string;
}

/** [text, when] */
export type ActivityItem = [string, string];

export interface NodeDetail {
  purpose: string;
  ctx?: string[];
  inputs?: InputRow[];
  actions?: string[];
  art?: Artifact;
  relNote?: string;
  readiness?: Readiness;
  blocker?: Blocker;
  stale?: StaleInfo;
  notReady?: NotReady;
  activity?: ActivityItem[];
  /** true if this node accepts an Approve / Request Changes response while needs-user */
  response?: boolean;
  ask?: string;
}

export interface ChatEntry {
  key: string;
  q: string;
  a: string;
  pills?: string[];
  /** [label, targetNodeId] */
  link?: [string, string];
}
