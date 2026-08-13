import { CHATS, DETAIL, STATE_VISUALS } from "./data";
import { effectiveState, nodesById } from "./derive";
import type { ChatEntry, NodeStateId } from "./types";

export type Route = "landing" | "login" | "campaigns" | "create" | "workspace";
export type WorkspaceTab = "overview" | "graph" | "monitoring";
export type OverlayKind = "artifact" | "context" | "impact" | null;

export interface AppState {
  route: Route;
  createStep: "empty" | "filled";
  tab: WorkspaceTab;
  graphSel: string | null;
  nodeStates: Record<string, NodeStateId>;
  actionNote: string | null;
  overlay: OverlayKind;
  rail: boolean;
  chat: ChatEntry[];
  kw: "pending" | "approved";
  monArt: "open" | "applied" | "dismissed";
}

export const initialAppState: AppState = {
  route: "landing",
  createStep: "empty",
  tab: "overview",
  graphSel: null,
  nodeStates: {},
  actionNote: null,
  overlay: null,
  rail: true,
  chat: [],
  kw: "pending",
  monArt: "open",
};

export type AppAction =
  | { type: "GO"; route: Route; extra?: Partial<AppState> }
  | { type: "SET"; patch: Partial<AppState> }
  | { type: "OPEN_NODE"; nodeId: string }
  | { type: "CLOSE_PANEL" }
  | { type: "PUSH_CHAT"; entry: ChatEntry }
  | { type: "ASK_CANNED"; key: string }
  | { type: "RUN_NODE_ACTION"; nodeId: string; label: string }
  | { type: "ASK_ABOUT_NODE"; nodeId: string }
  | { type: "APPROVE_NODE"; nodeId: string }
  | { type: "REQUEST_CHANGES"; nodeId: string }
  | { type: "APPLY_MONITORING_IMPACT" }
  | { type: "DISMISS_MONITORING_ARTIFACT" };

function askAboutWorkEntry(nodeId: string, includeRelNote: boolean): ChatEntry {
  const n = nodesById[nodeId];
  const d = DETAIL[nodeId] ?? {};
  const st = STATE_VISUALS[n.state];
  const purpose = d.purpose || "Work tracked as part of this campaign.";
  const a = includeRelNote
    ? `${purpose} Current state: ${st.label}.${d.relNote ? " " + d.relNote : ""}`
    : `${purpose} Current state: ${st.label}.`;
  return {
    key: `ask-${nodeId}-${Date.now()}`,
    q: `What is the state of ${n.title}?`,
    a,
    pills: [n.artifactLabel || "No artifact"],
  };
}

/**
 * Runs one of a node's canned "Work" action buttons. Mirrors the v3
 * bundle's exact label-keyed behavior — the same labels drive the same
 * recorded, deterministic state transitions.
 */
function runNodeAction(state: AppState, nodeId: string, label: string): AppState {
  const d = DETAIL[nodeId] ?? {};
  const art = d.art;

  switch (label) {
    case "Record access received":
      return {
        ...state,
        nodeStates: { ...state.nodeStates, access: "complete" },
        actionNote:
          "Access recorded as received. Query-level verification and the geography items are released; Monitoring Ready no longer has a blocking dependency.",
      };
    case "Re-analyze using new evidence":
      return {
        ...state,
        nodeStates: { ...state.nodeStates, [nodeId]: "active" },
        actionNote:
          "Re-analysis started against the current strategy. A new version comes back here for review; the existing one stays readable.",
      };
    case "Keep current result with rationale":
      return {
        ...state,
        nodeStates: { ...state.nodeStates, [nodeId]: "complete" },
        actionNote:
          "Kept as-is with your rationale recorded. The stale flag clears and the decision is on the record.",
      };
    case "Review impact":
      return {
        ...state,
        actionNote:
          nodeId === "onpage"
            ? "Impact: 6 of 14 page mappings assume the old segment order. Title patterns, schema, alt-text rules and canonicals are unaffected."
            : "Impact: the term list, volumes and difficulty hold. Only the intra-segment ordering and the Phase 1 shortlist need re-checking.",
      };
    case "Review what became stale":
      return {
        ...state,
        actionNote:
          "Two nodes were marked stale by this refinement: Keyword Research and On-Page SEO Plan. Technical SEO Audit and Competitor Research were checked and held.",
      };
    case "Compare with Campaign Strategy v2":
      return { ...state, tab: "graph", graphSel: "refine", actionNote: null, overlay: null };
    case "Compare questionnaire to answers":
      return {
        ...state,
        actionNote: "11 questions asked, 11 answered. 3 answers were partial and carried into the kickoff question set.",
      };
    case "Record client response":
      return {
        ...state,
        kw: "approved",
        actionNote: "Client response recorded. The Phase 1 target set is fixed and On-Page work has a final mapping input.",
      };
    case "Chase client":
      return { ...state, actionNote: "Chase recorded against the access request. This is the third chase since Jun 24." };
    case "Ask about this work":
      return {
        ...state,
        rail: true,
        chat: [...state.chat, askAboutWorkEntry(nodeId, true)],
      };
    default:
      if (art) return { ...state, overlay: "artifact" };
      return { ...state, actionNote: `${label} — recorded. In the real product DecisionOS would bring the result back here for review.` };
  }
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "GO":
      return { ...state, route: action.route, ...(action.extra ?? {}) };
    case "SET":
      return { ...state, ...action.patch };
    case "OPEN_NODE":
      return { ...state, tab: "graph", graphSel: action.nodeId, actionNote: null, overlay: null };
    case "CLOSE_PANEL":
      return { ...state, graphSel: null, actionNote: null };
    case "PUSH_CHAT":
      return { ...state, rail: true, chat: [...state.chat, action.entry] };
    case "ASK_CANNED": {
      const c = CHATS.find((x) => x.key === action.key);
      if (!c) return state;
      return { ...state, rail: true, chat: [...state.chat, c] };
    }
    case "RUN_NODE_ACTION":
      return runNodeAction(state, action.nodeId, action.label);
    case "ASK_ABOUT_NODE":
      return { ...state, rail: true, chat: [...state.chat, askAboutWorkEntry(action.nodeId, false)] };
    case "APPROVE_NODE": {
      const d = DETAIL[action.nodeId] ?? {};
      if (action.nodeId === "kwfin") {
        return {
          ...state,
          kw: "approved",
          overlay: null,
          actionNote:
            "Client response recorded as accepted. The Phase 1 target set is fixed; Content Planning and On-Page work now have a settled input.",
        };
      }
      return {
        ...state,
        nodeStates: { ...state.nodeStates, [action.nodeId]: "complete" },
        overlay: null,
        actionNote: `Accepted. ${d.art ? d.art.title : "The output"} is released to downstream work; the earlier version stays on the record.`,
      };
    }
    case "REQUEST_CHANGES":
      return {
        ...state,
        nodeStates: { ...state.nodeStates, [action.nodeId]: "active" },
        overlay: null,
        actionNote: "Changes requested. The node returns to active work with your note attached.",
      };
    case "APPLY_MONITORING_IMPACT":
      return {
        ...state,
        monArt: "applied",
        overlay: null,
        nodeStates: { ...state.nodeStates, pillars: "stale" },
      };
    case "DISMISS_MONITORING_ARTIFACT":
      return { ...state, monArt: "dismissed", overlay: null };
    default:
      return state;
  }
}
