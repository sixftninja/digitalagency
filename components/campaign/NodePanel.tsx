"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import { DETAIL, STATE_VISUALS } from "@/lib/campaign/data";
import { effectiveState, nodeRelationships, nodesById, edgeStrengthLabel } from "@/lib/campaign/derive";

const CHIP_STYLE =
  "display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9";

const FALLBACK_CTX = ["Client · Astral Adhesives", "Campaign Strategy v2", "Kickoff Record · Jun 24"];

function statusColor(status: string) {
  return (
    { Available: "#4ADCA8", Missing: "#F0563E", Stale: "#A78BFA", Contradictory: "#F2B544", Waiting: "#F2B544" }[status] ??
    "#8A9199"
  );
}

function edgeStrengthColor(kind: string) {
  return kind === "s" ? "#98A1A9" : kind === "b" ? "#F0563E" : kind === "f" ? "#A78BFA" : "#6F767D";
}

export default function NodePanel({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const nodeId = state.graphSel;
  if (!nodeId) return null;
  const n = nodesById[nodeId];
  const d = DETAIL[nodeId] ?? {};
  const eff = effectiveState(n, state.nodeStates, state.kw);
  const st = STATE_VISUALS[eff];
  const done = eff === "complete";
  const art = d.art;

  const readinessOn = !!d.readiness && !done;
  const blockerOn = !!d.blocker && eff === "blocked";
  const staleOn = !!d.stale && eff === "stale";
  const notReadyOn = !!d.notReady && eff === "not-ready";
  const activityOn = !!d.activity && eff === "active";
  const responseOn = !!d.response && eff === "needs-user";

  const ctx = d.ctx ?? FALLBACK_CTX;
  const inputs = (d.inputs ?? [["Campaign context", "Available"]]).map(([label, status]) => ({
    label,
    status: done && status === "Waiting" ? "Available" : status,
  }));
  const actions = d.actions ?? ["Ask about this work"];
  const artStatus = art ? (nodeId === "kwfin" && state.kw !== "pending" ? "Accepted" : art.status) : "";
  const artStatusColor =
    artStatus === "Accepted" || artStatus === "Current" || artStatus === "Recorded"
      ? "#4ADCA8"
      : artStatus.includes("stale") || artStatus.includes("Superseded")
        ? "#A78BFA"
        : "#F2B544";

  const { informedBy, informs } = nodeRelationships(nodeId, state.monArt);

  const closePanel = () => dispatch({ type: "CLOSE_PANEL" });
  const runAction = (label: string) => () => dispatch({ type: "RUN_NODE_ACTION", nodeId, label });
  const openArtifact = () => dispatch({ type: "SET", patch: { overlay: "artifact" } });
  const approveNode = () => dispatch({ type: "APPROVE_NODE", nodeId });
  const requestChanges = () => dispatch({ type: "REQUEST_CHANGES", nodeId });
  const askAboutNode = () => dispatch({ type: "ASK_ABOUT_NODE", nodeId });
  const goNode = (id: string) => () => dispatch({ type: "OPEN_NODE", nodeId: id });

  return (
    <div
      style={css(
        `position:absolute;top:96px;right:${state.rail ? 340 : 54}px;bottom:0;width:520px;background:#0B0C0E;border-left:1px solid #2A2F34;display:flex;flex-direction:column;z-index:6;box-shadow:-28px 0 56px rgba(0,0,0,.5);animation:fadein .18s ease both`
      )}
    >
      <div style={css("flex:none;padding:14px 20px;border-bottom:1px solid #1E2225;display:flex;align-items:center;justify-content:space-between;gap:14px;background:#0E1012")}>
        <div style={css("display:flex;align-items:center;gap:10px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>
            Node workspace
          </span>
          <span style={css("color:#3E464D")}>/</span>
          <span style={css("font-size:11.5px;color:#8A9199")}>
            {n.kind === "major" ? "Major work · produces a durable artifact" : "Lightweight work · records a decision or step"}
          </span>
        </div>
        <button onClick={closePanel} style={css("background:none;border:1px solid #2A2F34;border-radius:4px;padding:4px 9px;color:#C3CAD1;font-size:11.5px;cursor:pointer")}>
          Back to map
        </button>
      </div>

      <div style={css("flex:1;overflow:auto;padding:18px 20px 40px;display:flex;flex-direction:column;gap:18px")}>
        <div style={css("display:flex;flex-direction:column;gap:9px")}>
          <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:14px")}>
            <h2 style={css("margin:0;font:600 17px/1.25 Geist,sans-serif")}>{n.title}</h2>
            <span
              style={css(
                `flex:none;padding:4px 9px;border-radius:3px;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:${st.color};border:1px solid ${st.color}55;background:${st.bg}`
              )}
            >
              {st.label}
            </span>
          </div>
          <p style={css("margin:0;font-size:12.5px;line-height:1.6;color:#8A9199")}>
            {d.purpose ?? "Work tracked as part of this campaign."}
          </p>
        </div>

        {readinessOn && d.readiness && (
          <div style={css("display:flex;flex-direction:column;gap:11px;padding:14px;background:#131517;border:1px solid #23272B;border-radius:6px")}>
            <div style={css("display:flex;align-items:center;justify-content:space-between;gap:12px")}>
              <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Readiness</span>
              <span style={css(`padding:3px 8px;border-radius:3px;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#${d.readiness.tone};border:1px solid #${d.readiness.tone}55`)}>
                {d.readiness.label}
              </span>
            </div>
            <div style={css("display:grid;grid-template-columns:1fr 1fr;gap:14px")}>
              <div style={css("display:flex;flex-direction:column;gap:6px")}>
                <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#4ADCA8")}>Available</span>
                {d.readiness.available.map((t) => (
                  <span key={t} style={css("font-size:12px;line-height:1.5;color:#C3CAD1")}>{t}</span>
                ))}
              </div>
              <div style={css("display:flex;flex-direction:column;gap:6px")}>
                <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#F2B544")}>Unresolved</span>
                {d.readiness.missing.map((t) => (
                  <span key={t} style={css("font-size:12px;line-height:1.5;color:#C3CAD1")}>{t}</span>
                ))}
              </div>
            </div>
            <span style={css("font-size:12px;line-height:1.6;color:#98A1A9;padding-top:10px;border-top:1px solid #1E2225")}>{d.readiness.meaning}</span>
          </div>
        )}

        {blockerOn && d.blocker && (
          <div style={css("display:flex;flex-direction:column;gap:9px;padding:14px;background:rgba(240,86,62,.05);border:1px solid rgba(240,86,62,.3);border-radius:6px")}>
            <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#F0563E")}>Blocked · {d.blocker.duration}</span>
            <span style={css("font-size:13px;line-height:1.5")}>{d.blocker.what}</span>
            <span style={css("font-size:11.5px;color:#8A9199")}>Source: {d.blocker.source}</span>
            <span style={css("font-size:12px;line-height:1.6;color:#C3CAD1;padding-top:9px;border-top:1px solid rgba(240,86,62,.22)")}>{d.blocker.proceed}</span>
          </div>
        )}

        {staleOn && d.stale && (
          <div style={css("display:flex;flex-direction:column;gap:9px;padding:14px;background:rgba(167,139,250,.06);border:1px solid rgba(167,139,250,.34);border-radius:6px")}>
            <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#A78BFA")}>Stale · previously accepted</span>
            <span style={css("font-size:13px;line-height:1.55")}>{d.stale.changed}</span>
            <span style={css(CHIP_STYLE + ";align-self:flex-start")}>{d.stale.source}</span>
            <div style={css("display:flex;flex-direction:column;gap:6px;padding-top:9px;border-top:1px solid rgba(167,139,250,.22)")}>
              <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>May also be affected</span>
              {d.stale.affected.map(([text, targetId]) => (
                <span key={targetId} onClick={goNode(targetId)} style={css("font-size:12px;color:#8FA6FF;cursor:pointer")}>
                  {text} →
                </span>
              ))}
            </div>
          </div>
        )}

        {notReadyOn && d.notReady && (
          <div style={css("display:flex;flex-direction:column;gap:9px;padding:14px;background:#0E1012;border:1px dashed #2E3439;border-radius:6px")}>
            <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#6F767D")}>Not ready yet</span>
            <span style={css("font-size:12.5px;line-height:1.6;color:#C3CAD1")}>{d.notReady.why}</span>
            <div style={css("display:flex;flex-direction:column;gap:5px")}>
              {d.notReady.missing.map((t) => (
                <span key={t} style={css("font-size:12px;color:#8A9199")}>Missing — {t}</span>
              ))}
            </div>
            <span style={css("font-size:12px;line-height:1.6;color:#98A1A9;padding-top:9px;border-top:1px solid #1E2225")}>{d.notReady.canDo}</span>
          </div>
        )}

        {activityOn && d.activity && (
          <div style={css("display:flex;flex-direction:column;gap:9px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Underway</span>
            <div style={css("display:flex;flex-direction:column;gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
              {d.activity.map(([text, when]) => (
                <div key={text} style={css("background:#131517;padding:10px 13px;display:flex;align-items:center;justify-content:space-between;gap:12px")}>
                  <span style={css("font-size:12px;color:#C3CAD1")}>{text}</span>
                  <span style={css("flex:none;font:500 10.5px 'Geist Mono',monospace;color:#6F767D")}>{when}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={css("display:flex;flex-direction:column;gap:9px")}>
          <div style={css("display:flex;align-items:center;justify-content:space-between;gap:12px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>
              Context prepared for this work
            </span>
            <span style={css("font:500 11px 'Geist Mono',monospace;color:#5E666D")}>{ctx.length} items assembled from campaign state</span>
          </div>
          <div style={css("display:flex;flex-wrap:wrap;gap:6px")}>
            {ctx.map((t) => (
              <span key={t} style={css(CHIP_STYLE)}>{t}</span>
            ))}
          </div>
        </div>

        <div style={css("display:flex;flex-direction:column;gap:9px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Inputs</span>
          <div style={css("display:flex;flex-direction:column;gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
            {inputs.map((row) => (
              <div key={row.label} style={css("background:#131517;padding:10px 13px;display:flex;align-items:center;justify-content:space-between;gap:12px")}>
                <span style={css("font-size:12.5px")}>{row.label}</span>
                <span style={css(`flex:none;font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:${statusColor(row.status)}`)}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={css("display:flex;flex-direction:column;gap:9px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Work</span>
          <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
            {actions.map((label, i) => (
              <button
                key={label}
                onClick={runAction(label)}
                style={css(
                  i === 0
                    ? "padding:8px 13px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:4px;font:600 11.5px Geist,sans-serif;cursor:pointer"
                    : "padding:8px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {state.actionNote && (
            <span style={css("font-size:11.5px;color:#8FA6FF;padding:8px 11px;background:rgba(110,139,255,.07);border:1px solid rgba(110,139,255,.25);border-radius:5px;animation:fadein .2s ease both")}>
              {state.actionNote}
            </span>
          )}
        </div>

        {art && (
          <div style={css("display:flex;flex-direction:column;gap:11px;padding:14px;background:#131517;border:1px solid #2E3439;border-radius:6px")}>
            <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:12px")}>
              <div style={css("display:flex;flex-direction:column;gap:5px")}>
                <span style={css("font:600 13.5px Geist,sans-serif")}>{art.title}</span>
                <span style={css("font:500 11px 'Geist Mono',monospace;color:#6F767D")}>{art.meta}</span>
              </div>
              <span style={css(`flex:none;padding:3px 8px;border-radius:3px;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:${artStatusColor};border:1px solid #2E3439`)}>
                {artStatus}
              </span>
            </div>
            <div style={css("display:grid;grid-template-columns:96px 1fr;gap:7px 12px;align-items:baseline;font-size:12px")}>
              <span style={css("color:#6F767D")}>Generated from</span>
              <span style={css("color:#C3CAD1")}>{art.from}</span>
              <span style={css("color:#6F767D")}>Supersedes</span>
              <span style={css("color:#C3CAD1")}>{art.supersedes}</span>
              <span style={css("color:#6F767D")}>Decisions</span>
              <span style={css("color:#C3CAD1")}>{art.decisions}</span>
            </div>
            <button onClick={openArtifact} style={css("align-self:flex-start;padding:7px 12px;background:none;border:1px solid #2E3439;border-radius:4px;color:#C3CAD1;font-size:11.5px;cursor:pointer")}>
              Open artifact →
            </button>
          </div>
        )}

        {responseOn && (
          <div style={css("display:flex;flex-direction:column;gap:9px;padding:14px;background:rgba(242,181,68,.06);border:1px solid rgba(242,181,68,.3);border-radius:6px")}>
            <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#F2B544")}>Your response is needed</span>
            <span style={css("font-size:12.5px;line-height:1.6;color:#C3CAD1")}>{d.ask}</span>
            <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
              <button onClick={approveNode} style={css("padding:8px 13px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:4px;font:600 11.5px Geist,sans-serif;cursor:pointer")}>
                Approve
              </button>
              <button onClick={approveNode} style={css("padding:8px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                Edit &amp; Approve
              </button>
              <button onClick={requestChanges} style={css("padding:8px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                Request Changes
              </button>
              <button onClick={askAboutNode} style={css("padding:8px 13px;background:none;border:none;font-size:11.5px;color:#8A9199;cursor:pointer")}>
                Ask a question
              </button>
            </div>
          </div>
        )}

        <div style={css("display:grid;grid-template-columns:1fr 1fr;gap:14px;padding-top:4px;border-top:1px solid #1E2225")}>
          <div style={css("display:flex;flex-direction:column;gap:8px;padding-top:14px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Informed by</span>
            {informedBy.map(({ node, kind }) => (
              <div
                key={node.id}
                onClick={goNode(node.id)}
                style={css("display:flex;flex-direction:column;gap:3px;padding:8px 10px;background:#131517;border:1px solid #23272B;border-radius:5px;cursor:pointer")}
              >
                <span style={css("font-size:12px")}>{node.title}</span>
                <span style={css(`font:500 10px 'Geist Mono',monospace;color:${edgeStrengthColor(kind)}`)}>{edgeStrengthLabel(kind)}</span>
              </div>
            ))}
          </div>
          <div style={css("display:flex;flex-direction:column;gap:8px;padding-top:14px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Informs</span>
            {informs.map(({ node, kind }) => (
              <div
                key={node.id}
                onClick={goNode(node.id)}
                style={css("display:flex;flex-direction:column;gap:3px;padding:8px 10px;background:#131517;border:1px solid #23272B;border-radius:5px;cursor:pointer")}
              >
                <span style={css("font-size:12px")}>{node.title}</span>
                <span style={css(`font:500 10px 'Geist Mono',monospace;color:${edgeStrengthColor(kind)}`)}>{edgeStrengthLabel(kind)}</span>
              </div>
            ))}
          </div>
        </div>
        <span style={css("font-size:11.5px;line-height:1.6;color:#6F767D")}>
          {d.relNote ?? "These relationships are maintained from campaign state, not drawn by hand."}
        </span>
      </div>
    </div>
  );
}
