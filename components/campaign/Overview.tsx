"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import { attentionRows, graphCountLine, stateCounts } from "@/lib/campaign/derive";
import type { NodeStateId } from "@/lib/campaign/types";

const ATTENTION_DOT_COLOR: Partial<Record<NodeStateId, string>> = {
  "needs-user": "#F2B544",
  blocked: "#F0563E",
  stale: "#A78BFA",
};

export default function Overview({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const counts = stateCounts(state.nodeStates, state.kw);
  const attnRows = attentionRows(state.nodeStates, state.kw);
  const countLine = graphCountLine(counts);
  const execStateLabel = `${counts.active ?? 0} active · ${counts.ready ?? 0} ready`;

  const goGraph = () => dispatch({ type: "SET", patch: { tab: "graph", overlay: null } });
  const goMonitoring = () => dispatch({ type: "SET", patch: { tab: "monitoring", overlay: null } });
  const openRefine = () => dispatch({ type: "OPEN_NODE", nodeId: "refine" });

  return (
    <div style={css("display:flex;flex-direction:column;gap:22px;max-width:820px")}>
      <div style={css("display:flex;flex-direction:column;gap:8px")}>
        <h2 style={css("margin:0;font:600 18px Geist,sans-serif")}>Astral Adhesives — SEO Growth</h2>
        <p style={css("margin:0;font-size:13px;line-height:1.65;color:#8A9199;max-width:660px")}>
          Pre-sale research, strategy and proposal are closed. The campaign was handed to delivery after
          the Jun 24 kickoff, which revised the pre-sale strategy and left two earlier pieces of research
          to re-check. Execution is running in parallel across content, technical and off-page work;
          measurement is partially live.
        </p>
      </div>

      <div style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
        <div style={css("background:#131517;padding:14px 16px;display:flex;flex-direction:column;gap:6px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Pre-sale</span>
          <span style={css("font:600 14px Geist,sans-serif;color:#4ADCA8")}>Closed · deal won</span>
        </div>
        <div style={css("background:#131517;padding:14px 16px;display:flex;flex-direction:column;gap:6px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Strategy</span>
          <span style={css("font:600 14px Geist,sans-serif")}>Campaign Strategy v2</span>
        </div>
        <div style={css("background:#131517;padding:14px 16px;display:flex;flex-direction:column;gap:6px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Execution</span>
          <span style={css("font:600 14px Geist,sans-serif")}>{execStateLabel}</span>
        </div>
        <div style={css("background:#131517;padding:14px 16px;display:flex;flex-direction:column;gap:6px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Monitoring</span>
          <span style={css("font:600 14px Geist,sans-serif;color:#4ADCA8")}>Partially live</span>
        </div>
      </div>

      <div
        onClick={goGraph}
        style={css("display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 16px;background:#131517;border:1px solid #2E3439;border-radius:6px;cursor:pointer")}
      >
        <div style={css("display:flex;flex-direction:column;gap:5px")}>
          <span style={css("font:600 13px Geist,sans-serif")}>Campaign canvas</span>
          <span style={css("font-size:12px;color:#8A9199")}>{countLine}</span>
        </div>
        <span style={css("flex:none;font-size:11.5px;color:#8FA6FF")}>Open canvas →</span>
      </div>

      {state.monArt === "open" && (
        <div
          onClick={goMonitoring}
          style={css("display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 16px;background:rgba(110,139,255,.07);border:1px solid rgba(110,139,255,.3);border-radius:6px;cursor:pointer")}
        >
          <div style={css("display:flex;flex-direction:column;gap:4px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#8FA6FF")}>
              Monitoring artifact · unreviewed
            </span>
            <span style={css("font-size:12.5px;line-height:1.5")}>
              Consumer-category content is underperforming the industrial clusters — this may affect the
              content plan.
            </span>
          </div>
          <span style={css("flex:none;font-size:11.5px;color:#8FA6FF")}>Open monitoring →</span>
        </div>
      )}

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <div style={css("display:flex;align-items:baseline;gap:10px")}>
          <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Needs attention</h2>
          <span style={css("font:500 11px 'Geist Mono',monospace;color:#6F767D")}>{attnRows.length} open</span>
        </div>
        <div style={css("display:flex;flex-direction:column;gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
          {attnRows.map((row) => (
            <div
              key={row.nodeId}
              onClick={() => dispatch({ type: "OPEN_NODE", nodeId: row.nodeId })}
              style={css("background:#131517;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:14px;cursor:pointer")}
            >
              <div style={css("display:flex;align-items:center;gap:11px")}>
                <span
                  style={css(
                    `flex:none;width:6px;height:6px;border-radius:50%;background:${ATTENTION_DOT_COLOR[row.state] ?? "#6F767D"}`
                  )}
                />
                <div style={css("display:flex;flex-direction:column;gap:3px")}>
                  <span style={css("font-size:12.5px")}>{row.title}</span>
                  <span style={css("font-size:11.5px;color:#8A9199")}>{row.reason}</span>
                </div>
              </div>
              <span style={css("flex:none;font-size:11.5px;color:#8FA6FF")}>Open →</span>
            </div>
          ))}
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Current strategy</h2>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:18px;display:flex;flex-direction:column;gap:14px")}>
          <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:16px")}>
            <p style={css("margin:0;font:500 15px/1.5 Geist,sans-serif;max-width:520px")}>
              Grow qualified organic demand in Astral&apos;s industrial and construction adhesive segments,
              led by installer and specifier content.
            </p>
            <span style={css("flex:none;padding:4px 9px;border-radius:3px;background:#16191C;border:1px solid #2E3439;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#C3CAD1")}>
              Campaign Strategy v2
            </span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:7px;padding-top:12px;border-top:1px solid #1E2225")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>
              Revised after kickoff
            </span>
            <span style={css("font-size:12.5px;line-height:1.6;color:#C3CAD1")}>
              Installer and specifier content now leads Phase 1; dealer-facing content moves later.
              Industrial focus unchanged. Waterproofing was raised by the client as a growth area and is
              recorded as an open question.
            </span>
            <div style={css("display:flex;flex-wrap:wrap;gap:7px;padding-top:4px")}>
              <span style={css("display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                Kickoff Record · Jun 24
              </span>
              <span style={css("display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                Campaign Strategy — Pre-Sale v1
              </span>
            </div>
          </div>
          <button onClick={openRefine} style={css("align-self:flex-start;padding:7px 12px;background:none;border:1px solid #2E3439;border-radius:4px;color:#C3CAD1;font-size:11.5px;cursor:pointer")}>
            Open Strategy Refinement →
          </button>
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Campaign facts</h2>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:16px;display:grid;grid-template-columns:132px 1fr;gap:9px 14px;align-items:baseline;font-size:12.5px")}>
          <span style={css("color:#6F767D")}>Client</span>
          <span>Astral Adhesives — industrial, construction and consumer adhesives</span>
          <span style={css("color:#6F767D")}>Domain</span>
          <span style={css("font-family:'Geist Mono',monospace;color:#C3CAD1")}>astraladhesives.com · WordPress</span>
          <span style={css("color:#6F767D")}>Competitors</span>
          <span>Pidilite · 3M India · Henkel · Nerolac · Asian Paints · Birla Opus</span>
          <span style={css("color:#6F767D")}>Scope purchased</span>
          <span>Phased SEO: technical remediation, on-page, content, off-page, AI visibility</span>
          <span style={css("color:#6F767D")}>Contacts</span>
          <span>Digital Marketing Lead — operational · senior stakeholder holds sign-off</span>
          <span style={css("color:#6F767D")}>Prototype note</span>
          <span style={css("color:#8A9199")}>Reference campaign reconstructed for review. No DecisionOS execution history exists for it.</span>
        </div>
      </div>
    </div>
  );
}
