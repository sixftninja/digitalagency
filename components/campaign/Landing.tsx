"use client";

import type { Dispatch } from "react";
import type { AppAction } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

export default function Landing({ dispatch }: { dispatch: Dispatch<AppAction> }) {
  const goLogin = () => dispatch({ type: "GO", route: "login" });

  return (
    <div style={css("min-height:100vh;display:flex;flex-direction:column;background:#0B0C0E")}>
      <div style={css("flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 40px;height:64px;border-bottom:1px solid #1E2225")}>
        <span style={css("font:700 14px/1 Geist,sans-serif;letter-spacing:.14em")}>DigitalAgency</span>
        <div style={css("display:flex;align-items:center;gap:22px;font-size:13px;color:#8A9199")}>
          <span>Product</span>
          <span>How it works</span>
          <button onClick={goLogin} style={css("padding:8px 15px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 12.5px Geist,sans-serif;cursor:pointer")}>
            Sign in
          </button>
        </div>
      </div>
      <div style={css("flex:1;display:flex;flex-direction:column")}>
        <div style={css("padding:96px 40px 80px;border-bottom:1px solid #1E2225")}>
          <div style={css("max-width:1080px;display:flex;flex-direction:column;gap:26px")}>
            <span style={css("font:500 11px/1 'Geist Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:#8FA6FF")}>
              Powered by DecisionOS
            </span>
            <h1 style={css("margin:0;font:600 58px/1.08 Geist,sans-serif;letter-spacing:-.02em;max-width:820px")}>
              The campaign remembers what the agency already knows.
            </h1>
            <p style={css("margin:0;font-size:17px;line-height:1.6;color:#8A9199;max-width:600px")}>
              Briefs, calls, research, work and results held as one continuous state — so strategy
              changes when the evidence changes, not when someone remembers to update a deck.
            </p>
            <div style={css("display:flex;align-items:center;gap:14px;padding-top:8px")}>
              <button onClick={goLogin} style={css("padding:12px 20px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 13.5px Geist,sans-serif;cursor:pointer")}>
                Sign in
              </button>
              <button onClick={goLogin} style={css("padding:12px 20px;background:none;border:1px solid #2E3439;color:#C3CAD1;border-radius:5px;font:500 13.5px Geist,sans-serif;cursor:pointer")}>
                See the demo campaign
              </button>
            </div>
          </div>
        </div>
        <div style={css("display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #1E2225")}>
          <div style={css("padding:34px 40px;border-right:1px solid #1E2225;display:flex;flex-direction:column;gap:10px")}>
            <span style={css("font:500 11px 'Geist Mono',monospace;letter-spacing:.1em;color:#6F767D")}>01</span>
            <span style={css("font:600 15px Geist,sans-serif")}>Conversation becomes state</span>
            <span style={css("font-size:13px;line-height:1.6;color:#8A9199")}>
              Drop a brief, a proposal, a website, your call notes. What matters is extracted, sourced,
              and editable — not buried in a thread.
            </span>
          </div>
          <div style={css("padding:34px 40px;border-right:1px solid #1E2225;display:flex;flex-direction:column;gap:10px")}>
            <span style={css("font:500 11px 'Geist Mono',monospace;letter-spacing:.1em;color:#6F767D")}>02</span>
            <span style={css("font:600 15px Geist,sans-serif")}>Nothing changes silently</span>
            <span style={css("font-size:13px;line-height:1.6;color:#8A9199")}>
              Every durable change is proposed, reviewed and applied by a human. Conflicting claims
              stay visible until someone decides.
            </span>
          </div>
          <div style={css("padding:34px 40px;display:flex;flex-direction:column;gap:10px")}>
            <span style={css("font:500 11px 'Geist Mono',monospace;letter-spacing:.1em;color:#6F767D")}>03</span>
            <span style={css("font:600 15px Geist,sans-serif")}>Results reach strategy</span>
            <span style={css("font-size:13px;line-height:1.6;color:#8A9199")}>
              When monitoring contradicts the plan, it opens a revision review — with the old
              position still on the record.
            </span>
          </div>
        </div>
        <div style={css("padding:40px;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#6F767D")}>
          <span>DigitalAgency v0.0 · prototype</span>
          <span style={css("font-family:'Geist Mono',monospace")}>Front-end demo · no backend</span>
        </div>
      </div>
    </div>
  );
}
