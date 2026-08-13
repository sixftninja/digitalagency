"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import { DETAIL, STATE_VISUALS } from "@/lib/campaign/data";
import { effectiveState, nodesById } from "@/lib/campaign/derive";

export default function ArtifactModal({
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
  const art = d.art;
  if (!art) return null;

  const eff = effectiveState(n, state.nodeStates, state.kw);
  const responseOn = !!d.response && eff === "needs-user";
  const artStatus = nodeId === "kwfin" && state.kw !== "pending" ? "Accepted" : art.status;
  const artStatusColor =
    artStatus === "Accepted" || artStatus === "Current" || artStatus === "Recorded"
      ? "#4ADCA8"
      : artStatus.includes("stale") || artStatus.includes("Superseded")
        ? "#A78BFA"
        : "#F2B544";

  const closeOverlay = () => dispatch({ type: "SET", patch: { overlay: null } });
  const approveNode = () => dispatch({ type: "APPROVE_NODE", nodeId });
  const requestChanges = () => dispatch({ type: "REQUEST_CHANGES", nodeId });

  return (
    <>
      <div onClick={closeOverlay} style={css("position:absolute;inset:0;background:rgba(6,7,8,.68);animation:fadein .18s ease both")} />
      <div style={css("position:absolute;top:40px;left:50%;transform:translateX(-50%);width:760px;max-height:calc(100vh - 80px);background:#0B0C0E;border:1px solid #2A2F34;border-radius:8px;display:flex;flex-direction:column;overflow:hidden;animation:risec .22s ease both")}>
        <div style={css("flex:none;padding:18px 22px;border-bottom:1px solid #1E2225;display:flex;align-items:flex-start;justify-content:space-between;gap:20px")}>
          <div style={css("display:flex;flex-direction:column;gap:6px")}>
            <span style={css("font:600 15px Geist,sans-serif")}>{art.title}</span>
            <span style={css("font:500 11.5px 'Geist Mono',monospace;color:#6F767D")}>
              {art.meta} · supersedes {art.supersedes}
            </span>
          </div>
          <div style={css("display:flex;align-items:center;gap:12px")}>
            <span style={css(`flex:none;padding:3px 8px;border-radius:3px;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:${artStatusColor};border:1px solid #2E3439`)}>
              {artStatus}
            </span>
            <button onClick={closeOverlay} style={css("background:none;border:none;color:#8A9199;font-size:16px;cursor:pointer;padding:0")}>
              ×
            </button>
          </div>
        </div>
        <div style={css("flex:1;overflow:auto;padding:20px 22px;display:flex;flex-direction:column;gap:18px")}>
          {art.sections.map(([heading, body]) => (
            <div key={heading} style={css("display:flex;flex-direction:column;gap:7px")}>
              <span style={css("font:600 12.5px Geist,sans-serif")}>{heading}</span>
              <span style={css("font-size:12.5px;line-height:1.75;color:#C3CAD1")}>{body}</span>
            </div>
          ))}
          <div style={css("display:flex;flex-direction:column;gap:8px;padding-top:14px;border-top:1px solid #1E2225")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Evidence sources</span>
            <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
              {art.evidence.map((e) => (
                <span
                  key={e}
                  style={css(
                    "display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9"
                  )}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div style={css("flex:none;padding:14px 22px;border-top:1px solid #1E2225;display:flex;align-items:center;gap:9px")}>
          {responseOn && (
            <>
              <button onClick={approveNode} style={css("padding:8px 13px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:4px;font:600 11.5px Geist,sans-serif;cursor:pointer")}>
                Approve
              </button>
              <button onClick={requestChanges} style={css("padding:8px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                Request Changes
              </button>
            </>
          )}
          <button onClick={closeOverlay} style={css("padding:8px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
            Close
          </button>
          <span style={css("margin-left:auto;font-size:11.5px;color:#6F767D")}>
            Versions are kept — nothing is overwritten. Prototype reference content.
          </span>
        </div>
      </div>
    </>
  );
}
