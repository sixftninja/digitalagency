import {
  CHATS,
  DETAIL,
  EDGES,
  EDGE_STRENGTH_LABEL,
  MONITORING_FEEDBACK_EDGE,
  NODES,
  STATE_ATTENTION_REASON,
  STATE_ORDER,
  ATTENTION_NOTES,
} from "./data";
import type { CampaignEdge, CampaignNode, NodeStateId } from "./types";

export type MonitoringArtifactState = "open" | "applied" | "dismissed";

/**
 * A node's displayed state is its base state, unless overridden by a
 * recorded user action (nodeStates) or by campaign-specific logic — the
 * Keyword Finalization node reads the client response instead of a fixed
 * base state.
 */
export function effectiveState(
  node: CampaignNode,
  nodeStates: Record<string, NodeStateId>,
  kw: "pending" | "approved"
): NodeStateId {
  const override = nodeStates[node.id];
  if (override) return override;
  if (node.id === "kwfin") return kw === "pending" ? "needs-user" : "complete";
  return node.state;
}

export const GEOMETRY = {
  nodeWidth: 190,
  nodeHeight: 88,
  feedbackLane: 748,
  canvasWidth: 3470,
  canvasHeight: 800,
};

export const colX = (col: number) => 32 + col * 246;
export const rowY = (row: number) => 24 + row * 104;

export const nodesById: Record<string, CampaignNode> = Object.fromEntries(
  NODES.map((n) => [n.id, n])
);

export function effectiveEdges(monArt: MonitoringArtifactState): CampaignEdge[] {
  return monArt === "applied" ? [...EDGES, MONITORING_FEEDBACK_EDGE] : EDGES;
}

export interface NodeAnchor {
  x: number;
  cx: number;
  cy: number;
  bx: number;
  by: number;
}

export function nodeAnchor(id: string): NodeAnchor {
  const n = nodesById[id];
  const x = colX(n.col);
  const y = rowY(n.row);
  return {
    x,
    cx: x + GEOMETRY.nodeWidth,
    cy: y + GEOMETRY.nodeHeight / 2,
    bx: x + GEOMETRY.nodeWidth / 2,
    by: y + GEOMETRY.nodeHeight,
  };
}

const EDGE_LOOK: Record<string, { stroke: string; width: string; dash: string }> = {
  s: { stroke: "#3E464D", width: "1.5", dash: "" },
  w: { stroke: "#2A2F34", width: "1.5", dash: "5 5" },
  b: { stroke: "#F0563E", width: "1.5", dash: "4 4" },
  f: { stroke: "#A78BFA", width: "1.5", dash: "5 4" },
};

export function edgePath(edge: CampaignEdge): { d: string; stroke: string; width: string; dash: string } {
  const [fromId, toId, kind] = edge;
  const a = nodeAnchor(fromId);
  const b = nodeAnchor(toId);
  const look = EDGE_LOOK[kind];
  let d: string;
  if (kind === "f") {
    const lane = GEOMETRY.feedbackLane;
    d = `M${a.bx},${a.by} C${a.bx},${lane} ${b.bx},${lane} ${b.bx},${b.by}`;
  } else {
    const dx = Math.max(34, (b.x - a.cx) / 2);
    d = `M${a.cx},${a.cy} C${a.cx + dx},${a.cy} ${b.x - dx},${b.cy} ${b.x},${b.cy}`;
  }
  return { d, stroke: look.stroke, width: look.width, dash: look.dash };
}

export interface GraphLabel {
  x: number;
  y: number;
  text: string;
  fill: string;
}

export function graphLabels(monArt: MonitoringArtifactState): GraphLabel[] {
  const lane = GEOMETRY.feedbackLane;
  const mid = (p: string, q: string) => (nodeAnchor(p).cx + nodeAnchor(q).x) / 2;
  const labels: GraphLabel[] = [
    { x: (nodeAnchor("refine").bx + nodeAnchor("synth").bx) / 2, y: lane + 17, text: "kickoff evidence revises earlier strategy and research", fill: "#A78BFA" },
    { x: mid("access", "techseo"), y: nodeAnchor("techseo").cy + 30, text: "blocker recorded, work continues", fill: "#F0563E" },
    { x: mid("kwfin", "pillars"), y: nodeAnchor("pillars").cy - 14, text: "starts on unapproved plan", fill: "#5E666D" },
    { x: mid("tech", "synth"), y: nodeAnchor("synth").cy + 40, text: "partial evidence", fill: "#5E666D" },
    { x: mid("waudit", "tech"), y: nodeAnchor("tech").cy - 12, text: "raw evidence → interpretation", fill: "#5E666D" },
  ];
  if (monArt === "applied") {
    labels.push({
      x: (nodeAnchor("mon").bx + nodeAnchor("pillars").bx) / 2,
      y: lane + 34,
      text: "monitoring finding questions the content plan",
      fill: "#A78BFA",
    });
  }
  return labels;
}

export interface StateCounts extends Partial<Record<NodeStateId, number>> {}

export function stateCounts(
  nodeStates: Record<string, NodeStateId>,
  kw: "pending" | "approved"
): StateCounts {
  const counts: StateCounts = {};
  STATE_ORDER.forEach((k) => (counts[k] = 0));
  NODES.forEach((n) => {
    const st = effectiveState(n, nodeStates, kw);
    counts[st] = (counts[st] ?? 0) + 1;
  });
  return counts;
}

export interface AttentionRow {
  nodeId: string;
  title: string;
  reason: string;
  state: NodeStateId;
}

export function attentionRows(
  nodeStates: Record<string, NodeStateId>,
  kw: "pending" | "approved"
): AttentionRow[] {
  const flagged: NodeStateId[] = ["needs-user", "blocked", "stale"];
  return NODES.filter((n) => flagged.includes(effectiveState(n, nodeStates, kw)))
    .sort((a, b) => {
      const sa = effectiveState(a, nodeStates, kw);
      const sb = effectiveState(b, nodeStates, kw);
      return STATE_ORDER.indexOf(sa) - STATE_ORDER.indexOf(sb);
    })
    .map((n) => {
      const st = effectiveState(n, nodeStates, kw);
      return {
        nodeId: n.id,
        title: n.title,
        reason: ATTENTION_NOTES[n.id] ?? STATE_ATTENTION_REASON[st] ?? "",
        state: st,
      };
    });
}

export function graphCountLine(counts: StateCounts): string {
  return `${NODES.length} work nodes · ${counts["needs-user"] ?? 0} need you · ${
    counts.blocked ?? 0
  } blocked · ${counts.stale ?? 0} stale · ${counts.active ?? 0} active · ${counts.complete ?? 0} complete`;
}

export function edgeStrengthLabel(kind: string): string {
  return EDGE_STRENGTH_LABEL[kind] ?? "";
}

export function nodeRelationships(nodeId: string, monArt: MonitoringArtifactState) {
  const edges = effectiveEdges(monArt);
  const informedBy = edges
    .filter((e) => e[1] === nodeId)
    .map((e) => ({ node: nodesById[e[0]], kind: e[2] }));
  const informs = edges
    .filter((e) => e[0] === nodeId)
    .map((e) => ({ node: nodesById[e[1]], kind: e[2] }));
  return { informedBy, informs };
}

export function unaskedChatPrompts(askedKeys: Set<string>) {
  return CHATS.filter((c) => !askedKeys.has(c.key));
}

export function detailFor(nodeId: string) {
  return DETAIL[nodeId];
}
