"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

interface TargetKeywordRow {
  keyword: string;
  cluster: "Industrial" | "Construction" | "Consumer";
  current: string;
  change: string;
  trend: "up" | "down" | "flat";
}

const TARGET_KEYWORDS: TargetKeywordRow[] = [
  { keyword: "epoxy adhesive for metal bonding", cluster: "Industrial", current: "3", change: "+9", trend: "up" },
  { keyword: "structural adhesive for assembly line", cluster: "Industrial", current: "5", change: "+12", trend: "up" },
  { keyword: "tile adhesive for exterior cladding", cluster: "Construction", current: "9", change: "+6", trend: "up" },
  { keyword: "waterproofing adhesive for terrace", cluster: "Construction", current: "17", change: "+4", trend: "up" },
  { keyword: "best glue for wood", cluster: "Consumer", current: "28", change: "−3", trend: "down" },
  { keyword: "multipurpose adhesive", cluster: "Consumer", current: "22", change: "0", trend: "flat" },
];

export default function MonitoringDashboard({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const openMonImpact = () => dispatch({ type: "SET", patch: { overlay: "impact" } });
  const dismissMonArt = () => dispatch({ type: "DISMISS_MONITORING_ARTIFACT" });
  const openPillars = () => dispatch({ type: "OPEN_NODE", nodeId: "pillars" });

  return (
    <div style={css("display:flex;flex-direction:column;gap:22px;max-width:840px")}>
      <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:20px")}>
        <div style={css("display:flex;flex-direction:column;gap:5px")}>
          <h2 style={css("margin:0;font:600 15px Geist,sans-serif")}>Monitoring</h2>
          <span style={css("font-size:12px;color:#8A9199")}>
            Week 12 · industrial and consumer clusters both live · query-level data incomplete
          </span>
        </div>
        <span style={css("flex:none;font:500 11px 'Geist Mono',monospace;color:#6F767D;text-align:right;max-width:250px;line-height:1.6")}>
          Monitoring is a dashboard, not a graph. Findings return to the canvas as artifacts.
        </span>
      </div>

      <div style={css("display:grid;grid-template-columns:repeat(4,1fr);gap:10px")}>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:15px;display:flex;flex-direction:column;gap:7px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Organic sessions</span>
          <span style={css("font:600 24px/1 Geist,sans-serif")}>7,820</span>
          <span style={css("font-size:11.5px;color:#4ADCA8")}>+18% vs prior 4 weeks</span>
        </div>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:15px;display:flex;flex-direction:column;gap:7px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Target kw in top 10</span>
          <span style={css("font:600 24px/1 Geist,sans-serif")}>
            6 <span style={css("font-size:13px;color:#6F767D")}>/ 22</span>
          </span>
          <span style={css("font-size:11.5px;color:#4ADCA8")}>+2 this month</span>
        </div>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:15px;display:flex;flex-direction:column;gap:7px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>AI citations</span>
          <span style={css("font:600 24px/1 Geist,sans-serif")}>11</span>
          <span style={css("font-size:11.5px;color:#8A9199")}>of 40 tracked prompts</span>
        </div>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:15px;display:flex;flex-direction:column;gap:7px")}>
          <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Mobile LCP</span>
          <span style={css("font:600 24px/1 Geist,sans-serif;color:#F2B544")}>4.2s</span>
          <span style={css("font-size:11.5px;color:#F2B544")}>Technical work in progress</span>
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <div style={css("display:flex;align-items:baseline;justify-content:space-between")}>
          <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Monitoring artifacts</h2>
          <span style={css("font:500 11px 'Geist Mono',monospace;color:#6F767D")}>1 unreviewed</span>
        </div>

        {state.monArt === "open" && (
          <div style={css("padding:16px;background:rgba(110,139,255,.06);border:1px solid rgba(110,139,255,.3);border-radius:6px;display:flex;flex-direction:column;gap:12px")}>
            <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:20px")}>
              <div style={css("display:flex;flex-direction:column;gap:7px")}>
                <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#8FA6FF")}>
                  Performance finding · Aug 10
                </span>
                <span style={css("font:500 14px/1.45 Geist,sans-serif;max-width:560px")}>
                  Consumer-category articles are drawing traffic that does not convert, while
                  installer-oriented industrial pages are outperforming them 3.1×. The content plan&apos;s
                  consumer allocation looks wrong for this campaign.
                </span>
                <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
                  <span style={css("display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                    GA4 · Aug 10
                  </span>
                  <span style={css("display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                    Rank tracking · Aug 9
                  </span>
                </div>
              </div>
              <div style={css("flex:none;display:flex;flex-direction:column;gap:7px")}>
                <button onClick={openMonImpact} style={css("padding:8px 13px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:4px;font:600 11.5px Geist,sans-serif;cursor:pointer")}>
                  Review campaign impact
                </button>
                <button onClick={dismissMonArt} style={css("padding:7px 13px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {state.monArt === "applied" && (
          <div style={css("padding:14px 16px;background:rgba(167,139,250,.06);border:1px solid rgba(167,139,250,.34);border-radius:6px;display:flex;align-items:center;justify-content:space-between;gap:16px;animation:rise .3s ease both")}>
            <div style={css("display:flex;flex-direction:column;gap:4px")}>
              <span style={css("font-size:12.5px;color:#C9B6FF")}>Impact applied · Aug 10</span>
              <span style={css("font-size:12px;line-height:1.5;color:#8A9199")}>
                Content Planning is marked stale on the canvas, with this finding recorded as the reason.
                Nothing was deleted.
              </span>
            </div>
            <button onClick={openPillars} style={css("flex:none;padding:7px 12px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
              See it on the canvas →
            </button>
          </div>
        )}

        {state.monArt === "dismissed" && (
          <div style={css("padding:13px 16px;background:#131517;border:1px solid #2E3439;border-radius:6px;font-size:12.5px;color:#C3CAD1")}>
            Finding dismissed. It stays attached to the campaign as evidence and can be reopened.
          </div>
        )}
      </div>

      <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:16px;display:flex;flex-direction:column;gap:14px")}>
        <div style={css("display:flex;align-items:baseline;justify-content:space-between")}>
          <span style={css("font:600 12.5px Geist,sans-serif")}>Organic sessions by cluster</span>
          <div style={css("display:flex;gap:14px;font-size:11px;color:#8A9199")}>
            <span style={css("display:inline-flex;align-items:center;gap:6px")}>
              <span style={css("width:8px;height:8px;border-radius:2px;background:#6E8BFF")} />
              Industrial / installer
            </span>
            <span style={css("display:inline-flex;align-items:center;gap:6px")}>
              <span style={css("width:8px;height:8px;border-radius:2px;background:#3E464D")} />
              Consumer
            </span>
          </div>
        </div>
        <svg viewBox="0 0 720 180" style={css("width:100%;height:180px")}>
          <line x1={0} y1={179} x2={720} y2={179} stroke="#23272B" strokeWidth={1} />
          <line x1={0} y1={120} x2={720} y2={120} stroke="#1A1E21" strokeWidth={1} />
          <line x1={0} y1={60} x2={720} y2={60} stroke="#1A1E21" strokeWidth={1} />
          <polyline
            points="0,168 60,160 120,150 180,138 240,122 300,104 360,88 420,70 480,54 540,42 600,30 660,20 720,12"
            fill="none"
            stroke="#6E8BFF"
            strokeWidth={2}
          />
          <polyline
            points="0,172 60,170 120,168 180,166 240,164 300,161 360,159 420,158 480,156 540,155 600,153 660,152 720,150"
            fill="none"
            stroke="#3E464D"
            strokeWidth={2}
          />
        </svg>
        <div style={css("display:flex;justify-content:space-between;font:500 10.5px 'Geist Mono',monospace;color:#6F767D")}>
          <span>W1</span>
          <span>W4</span>
          <span>W8</span>
          <span>W12</span>
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Monitoring baseline</h2>
        <div style={css("background:#131517;border:1px solid #23272B;border-radius:6px;padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:14px 20px;font-size:12.5px")}>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Baseline organic traffic</span>
            <span>4,910 sessions / month at baseline (Jul 1)</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Target keywords</span>
            <span>22 Phase 1 targets across 4 intent sets</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Backlinks at baseline</span>
            <span>318 referring domains</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>AI citation set</span>
            <span>40 tracked prompts, 4 at baseline</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Strategy version measured</span>
            <span>Campaign Strategy v2</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:5px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Work being measured</span>
            <span>Technical remediation, 4 published articles, 18 submissions</span>
          </div>
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;gap:10px")}>
        <h2 style={css("margin:0;font:600 13px Geist,sans-serif")}>Target keywords</h2>
        <div style={css("display:flex;flex-direction:column;gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
          <div style={css("background:#0E1012;padding:9px 15px;display:grid;grid-template-columns:1fr 108px 72px 72px;gap:12px;font:500 10.5px 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6F767D")}>
            <span>Keyword</span>
            <span>Cluster</span>
            <span>Current</span>
            <span>Change</span>
          </div>
          {TARGET_KEYWORDS.map((row) => (
            <div
              key={row.keyword}
              style={css("background:#131517;padding:11px 15px;display:grid;grid-template-columns:1fr 108px 72px 72px;gap:12px;align-items:center;font-size:12.5px")}
            >
              <span>{row.keyword}</span>
              <span style={css(`color:${row.cluster === "Consumer" ? "#8A9199" : "#8FA6FF"}`)}>{row.cluster}</span>
              <span style={css("font-family:'Geist Mono',monospace")}>{row.current}</span>
              <span
                style={css(
                  `font-family:'Geist Mono',monospace;color:${
                    row.trend === "up" ? "#4ADCA8" : row.trend === "down" ? "#F0563E" : "#8A9199"
                  }`
                )}
              >
                {row.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
