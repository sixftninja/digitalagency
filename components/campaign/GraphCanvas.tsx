"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import { NODES, STATE_ORDER, STATE_VISUALS } from "@/lib/campaign/data";
import {
  GEOMETRY,
  colX,
  edgePath,
  effectiveEdges,
  effectiveState,
  graphCountLine,
  graphLabels as computeGraphLabels,
  rowY,
  stateCounts,
} from "@/lib/campaign/derive";

function markStyle(color: string) {
  return css(
    `flex:none;width:15px;height:15px;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:9.5px;line-height:1;color:${color};border:1px solid ${color}`
  );
}

export default function GraphCanvas({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const counts = stateCounts(state.nodeStates, state.kw);
  const countLine = graphCountLine(counts);
  const edges = effectiveEdges(state.monArt);
  const labels = computeGraphLabels(state.monArt);

  return (
    <div style={css("display:flex;flex-direction:column;gap:16px")}>
      <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:24px")}>
        <div style={css("display:flex;flex-direction:column;gap:5px")}>
          <h2 style={css("margin:0;font:600 15px Geist,sans-serif")}>Campaign canvas</h2>
          <span style={css("font-size:12px;color:#8A9199")}>How this campaign is actually operating — {countLine}</span>
        </div>
        <span style={css("flex:none;font:500 11px 'Geist Mono',monospace;color:#6F767D;text-align:right;max-width:250px;line-height:1.6")}>
          Constructed from campaign state, not drawn by hand. Nodes and dependencies are not user-editable.
        </span>
      </div>

      <div style={css("display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:11px 14px;background:#0E1012;border:1px solid #1E2225;border-radius:6px")}>
        {STATE_ORDER.map((key) => {
          const visual = STATE_VISUALS[key];
          return (
            <span key={key} style={css("display:inline-flex;align-items:center;gap:7px;font:500 11px 'Geist Mono',monospace;color:#98A1A9")}>
              <span style={markStyle(visual.color)}>{visual.mark}</span>
              {visual.label}
              <span style={css("color:#5E666D")}>{counts[key] ?? 0}</span>
            </span>
          );
        })}
        <span style={css("display:inline-flex;align-items:center;gap:7px;font:500 11px 'Geist Mono',monospace;color:#6F767D;margin-left:auto")}>
          <span style={css("width:22px;height:0;border-top:1px dashed #2E3439")} />
          weak dependency
        </span>
      </div>

      <div style={css("overflow:auto;border:1px solid #1E2225;border-radius:6px;background:#0A0B0D;height:calc(100vh - 300px);min-height:420px")}>
        <div style={css(`position:relative;width:${GEOMETRY.canvasWidth}px;height:${GEOMETRY.canvasHeight}px`)}>
          <svg
            viewBox={`0 0 ${GEOMETRY.canvasWidth} ${GEOMETRY.canvasHeight}`}
            style={css(`position:absolute;left:0;top:0;width:${GEOMETRY.canvasWidth}px;height:${GEOMETRY.canvasHeight}px;pointer-events:none`)}
          >
            {edges.map((edge, i) => {
              const p = edgePath(edge);
              return <path key={i} d={p.d} fill="none" stroke={p.stroke} strokeWidth={p.width} strokeDasharray={p.dash} />;
            })}
            {labels.map((label, i) => (
              <text key={i} x={label.x} y={label.y} fill={label.fill} fontSize="10" fontFamily="Geist Mono, monospace" textAnchor="middle">
                {label.text}
              </text>
            ))}
          </svg>
          {NODES.map((n) => {
            const eff = effectiveState(n, state.nodeStates, state.kw);
            const visual = STATE_VISUALS[eff];
            const selected = state.graphSel === n.id;
            const attn = eff === "needs-user";
            const wrapStyle = css(
              `position:absolute;left:${colX(n.col)}px;top:${rowY(n.row)}px;width:${GEOMETRY.nodeWidth}px;height:${
                GEOMETRY.nodeHeight
              }px;padding:9px 11px;display:flex;flex-direction:column;gap:6px;background:${visual.bg};border:${
                visual.border
              };border-radius:6px;cursor:pointer;z-index:2;box-shadow:${selected ? "0 0 0 2px #E8EAED" : "none"}`
            );
            const titleStyle = css(
              `font:${n.kind === "major" ? 600 : 500} 12px/1.3 Geist,sans-serif;color:${
                n.kind === "major" ? "#E6E9EC" : "#C3CAD1"
              }`
            );
            const stateStyle = css(`font:600 9.5px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:${visual.color}`);
            return (
              <div key={n.id} onClick={() => dispatch({ type: "OPEN_NODE", nodeId: n.id })} style={wrapStyle}>
                <div style={css("display:flex;align-items:flex-start;gap:8px")}>
                  <span style={markStyle(visual.color)}>{visual.mark}</span>
                  <span style={titleStyle}>{n.title}</span>
                </div>
                <div style={css("display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto")}>
                  <span style={stateStyle}>{visual.label}</span>
                  {attn && <span style={css("font:500 9.5px 'Geist Mono',monospace;color:#F2B544")}>needs you</span>}
                </div>
                <span style={css("font:500 10px 'Geist Mono',monospace;color:#5E666D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis")}>
                  {n.artifactLabel || "Lightweight work · no artifact"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <span style={css("font-size:11.5px;color:#6F767D")}>
        Left to right runs pre-sale → post-sale → execution → monitoring, but the graph is not a sequence:
        branches run in parallel, some work starts before its inputs are complete, and later evidence feeds
        back into earlier work. Scroll sideways; click any node to open its workspace.
      </span>
    </div>
  );
}
