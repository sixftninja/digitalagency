"use client";

import type { Dispatch } from "react";
import type { AppAction } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

const CHIP_STYLE =
  "display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9";

export default function ImpactModal({ dispatch }: { dispatch: Dispatch<AppAction> }) {
  const closeOverlay = () => dispatch({ type: "SET", patch: { overlay: null } });
  const dismissMonArt = () => dispatch({ type: "DISMISS_MONITORING_ARTIFACT" });
  const applyMonImpact = () => dispatch({ type: "APPLY_MONITORING_IMPACT" });

  return (
    <>
      <div onClick={closeOverlay} style={css("position:absolute;inset:0;background:rgba(6,7,8,.68);animation:fadein .18s ease both")} />
      <div style={css("position:absolute;top:40px;left:50%;transform:translateX(-50%);width:800px;max-height:calc(100vh - 80px);background:#0B0C0E;border:1px solid #2A2F34;border-radius:8px;display:flex;flex-direction:column;overflow:hidden;animation:risec .22s ease both")}>
        <div style={css("flex:none;padding:18px 24px;border-bottom:1px solid #1E2225;display:flex;align-items:flex-start;justify-content:space-between;gap:20px")}>
          <div style={css("display:flex;flex-direction:column;gap:6px")}>
            <span style={css("font:600 15px Geist,sans-serif")}>Monitoring finding — campaign impact</span>
            <span style={css("font:500 11.5px 'Geist Mono',monospace;color:#6F767D")}>Performance finding · Aug 10 · affects 3 pieces of campaign work</span>
          </div>
          <button onClick={closeOverlay} style={css("background:none;border:none;color:#8A9199;font-size:16px;cursor:pointer;padding:0")}>
            ×
          </button>
        </div>
        <div style={css("flex:1;overflow:auto;padding:20px 24px;display:flex;flex-direction:column;gap:20px")}>
          <div style={css("display:flex;flex-direction:column;gap:9px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>What monitoring shows</span>
            <p style={css("margin:0;font:500 16px/1.5 Geist,sans-serif")}>
              Consumer-category articles draw traffic that does not convert. Installer-oriented industrial
              pages outperform them 3.1× on qualified sessions and hold six top-ten positions to the
              consumer set&apos;s none.
            </p>
            <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
              <span style={css(CHIP_STYLE)}>GA4 · Aug 10</span>
              <span style={css(CHIP_STYLE)}>Rank tracking · Aug 9</span>
              <span style={css(CHIP_STYLE)}>Monitoring baseline · Jul 1</span>
            </div>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:9px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Campaign work this touches</span>
            <div style={css("display:flex;flex-direction:column;gap:1px;background:#1E2225;border:1px solid #1E2225;border-radius:6px;overflow:hidden")}>
              <div style={css("background:#131517;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:14px")}>
                <div style={css("display:flex;flex-direction:column;gap:4px")}>
                  <span style={css("font-size:12.5px")}>Content Planning — Content Plan v1</span>
                  <span style={css("font-size:11.5px;color:#8A9199")}>
                    The consumer allocation rests on an assumption this finding contradicts. Marked stale for reconsideration.
                  </span>
                </div>
                <span style={css("flex:none;font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#A78BFA")}>Becomes stale</span>
              </div>
              <div style={css("background:#131517;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:14px")}>
                <div style={css("display:flex;flex-direction:column;gap:4px")}>
                  <span style={css("font-size:12.5px")}>Content Production</span>
                  <span style={css("font-size:11.5px;color:#8A9199")}>Two unwritten consumer briefs would be revised before drafting.</span>
                </div>
                <span style={css("flex:none;font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#8A9199")}>Downstream</span>
              </div>
              <div style={css("background:#131517;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:14px")}>
                <div style={css("display:flex;flex-direction:column;gap:4px")}>
                  <span style={css("font-size:12.5px")}>Strategy Refinement — Campaign Strategy v2</span>
                  <span style={css("font-size:11.5px;color:#8A9199")}>
                    Segment weighting is a strategy-level question. Recorded as an open question, not changed automatically.
                  </span>
                </div>
                <span style={css("flex:none;font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#8A9199")}>Open question</span>
              </div>
            </div>
          </div>
          <span style={css("font-size:12px;line-height:1.65;color:#98A1A9")}>
            Applying this records the finding against the affected work. Existing artifacts and their
            versions stay intact — Content Plan v1 remains readable with the reason it was questioned
            attached to it.
          </span>
        </div>
        <div style={css("flex:none;padding:16px 24px;border-top:1px solid #1E2225;display:flex;align-items:center;gap:12px")}>
          <button onClick={applyMonImpact} style={css("padding:9px 15px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 12.5px Geist,sans-serif;cursor:pointer")}>
            Apply impact to campaign
          </button>
          <button onClick={dismissMonArt} style={css("padding:9px 15px;background:none;border:1px solid #2E3439;border-radius:5px;font-size:12.5px;color:#C3CAD1;cursor:pointer")}>
            Dismiss finding
          </button>
          <button onClick={closeOverlay} style={css("padding:9px 15px;background:none;border:none;font-size:12.5px;color:#8A9199;cursor:pointer")}>
            Close
          </button>
          <span style={css("margin-left:auto;font-size:11.5px;color:#6F767D")}>Monitoring stays a dashboard — only the finding travels.</span>
        </div>
      </div>
    </>
  );
}
