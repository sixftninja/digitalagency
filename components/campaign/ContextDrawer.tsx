"use client";

import type { Dispatch } from "react";
import type { AppAction } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

const CHIP_STYLE =
  "display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9";

export default function ContextDrawer({ dispatch }: { dispatch: Dispatch<AppAction> }) {
  const closeOverlay = () => dispatch({ type: "SET", patch: { overlay: null } });

  return (
    <>
      <div onClick={closeOverlay} style={css("position:absolute;inset:0;background:rgba(6,7,8,.6);animation:fadein .18s ease both")} />
      <div style={css("position:absolute;top:0;right:0;bottom:0;width:440px;background:#0E1012;border-left:1px solid #2A2F34;display:flex;flex-direction:column;animation:fadein .2s ease both")}>
        <div style={css("flex:none;padding:16px 20px;border-bottom:1px solid #1E2225;display:flex;align-items:center;justify-content:space-between")}>
          <span style={css("font:600 13.5px Geist,sans-serif")}>Campaign context</span>
          <button onClick={closeOverlay} style={css("background:none;border:none;color:#8A9199;font-size:16px;cursor:pointer;padding:0")}>
            ×
          </button>
        </div>
        <div style={css("flex:1;overflow:auto;padding:18px 20px;display:flex;flex-direction:column;gap:18px")}>
          <div style={css("display:flex;flex-direction:column;gap:8px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Stakeholders</span>
            <div style={css("display:flex;flex-direction:column;gap:7px;font-size:12.5px")}>
              <div style={css("display:flex;justify-content:space-between;gap:10px")}>
                <span>Pranesh</span>
                <span style={css("color:#8A9199")}>Agency strategy</span>
              </div>
              <div style={css("display:flex;justify-content:space-between;gap:10px")}>
                <span>Rohit</span>
                <span style={css("color:#8A9199")}>PM</span>
              </div>
              <div style={css("display:flex;justify-content:space-between;gap:10px")}>
                <span>Gaurav</span>
                <span style={css("color:#8A9199")}>SEO lead</span>
              </div>
              <div style={css("display:flex;justify-content:space-between;gap:10px")}>
                <span>Digital Marketing Lead</span>
                <span style={css("color:#8A9199")}>Client contact</span>
              </div>
              <div style={css("display:flex;justify-content:space-between;gap:10px")}>
                <span>CMO</span>
                <span style={css("color:#F2B544")}>Final approver</span>
              </div>
            </div>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:8px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Soft knowledge</span>
            <div style={css("padding:11px 13px;background:#131517;border:1px solid #23272B;border-radius:6px;display:flex;flex-direction:column;gap:7px")}>
              <span style={css("font-size:12.5px;line-height:1.6;color:#C3CAD1")}>
                Digital Marketing Lead is the operational contact, but the CMO is the actual final
                decision-maker. CMO availability is limited, so important approvals require lead time.
              </span>
              <span style={css(CHIP_STYLE + ";align-self:flex-start")}>Client call · Pranesh</span>
            </div>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:8px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>External dependency</span>
            <div style={css("padding:12px 13px;background:#131517;border:1px solid rgba(240,86,62,.3);border-radius:6px;display:flex;flex-direction:column;gap:9px")}>
              <span style={css("font:600 10px Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#F0563E")}>Waiting on client · 4 days</span>
              <span style={css("font-size:12.5px")}>Google Search Console access</span>
              <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
                <button onClick={closeOverlay} style={css("padding:5px 10px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                  Mark received
                </button>
                <button onClick={closeOverlay} style={css("padding:5px 10px;background:none;border:1px solid #2E3439;border-radius:4px;font-size:11.5px;color:#C3CAD1;cursor:pointer")}>
                  Add note
                </button>
              </div>
            </div>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:8px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Unanswered questions</span>
            <span style={css("font-size:12.5px;color:#6F767D;padding:8px 11px;border:1px dashed #2A2F34;border-radius:5px")}>Reporting cadence</span>
            <span style={css("font-size:12.5px;color:#6F767D;padding:8px 11px;border:1px dashed #2A2F34;border-radius:5px")}>Content sign-off owner</span>
          </div>
          <div style={css("display:flex;flex-direction:column;gap:8px")}>
            <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.09em;text-transform:uppercase;color:#6F767D")}>Documents</span>
            <div style={css("display:flex;flex-wrap:wrap;gap:7px")}>
              <span style={css(CHIP_STYLE)}>Answered Brief · Jun 24</span>
              <span style={css(CHIP_STYLE)}>Proposal · Jun 20</span>
              <span style={css(CHIP_STYLE)}>Kickoff Notes · Jun 24</span>
              <span style={css(CHIP_STYLE)}>Ahrefs · Aug 8</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
