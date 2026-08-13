"use client";

import type { Dispatch } from "react";
import type { AppAction } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

export default function Login({ dispatch }: { dispatch: Dispatch<AppAction> }) {
  const goCampaigns = () => dispatch({ type: "GO", route: "campaigns" });
  const goLanding = () => dispatch({ type: "GO", route: "landing" });

  return (
    <div style={css("min-height:100vh;display:grid;grid-template-columns:1fr 480px;background:#0B0C0E")}>
      <div style={css("padding:40px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid #1E2225")}>
        <span style={css("font:700 14px/1 Geist,sans-serif;letter-spacing:.14em")}>DigitalAgency</span>
        <p style={css("margin:0;font:500 26px/1.35 Geist,sans-serif;max-width:520px;color:#C3CAD1")}>
          Start, run, finish and monitor a campaign in one place — and let what you learn change the plan.
        </p>
        <span style={css("font-size:12px;color:#6F767D;font-family:'Geist Mono',monospace")}>Powered by DecisionOS</span>
      </div>
      <div style={css("padding:40px;display:flex;flex-direction:column;justify-content:center;gap:22px;background:#0E1012")}>
        <div style={css("display:flex;flex-direction:column;gap:7px")}>
          <h1 style={css("margin:0;font:600 22px Geist,sans-serif")}>Sign in</h1>
          <span style={css("font-size:13px;color:#8A9199")}>Any credentials work in this prototype.</span>
        </div>
        <div style={css("display:flex;flex-direction:column;gap:14px")}>
          <label style={css("display:flex;flex-direction:column;gap:7px")}>
            <span style={css("font-size:12px;color:#8A9199")}>Work email</span>
            <input
              type="email"
              defaultValue="rohit@digitalagency.co"
              style={css("padding:11px 13px;background:#131517;border:1px solid #2A2F34;border-radius:5px;color:#E6E9EC;font-size:13.5px;outline:none")}
            />
          </label>
          <label style={css("display:flex;flex-direction:column;gap:7px")}>
            <span style={css("font-size:12px;color:#8A9199")}>Password</span>
            <input
              type="password"
              defaultValue="prototype"
              style={css("padding:11px 13px;background:#131517;border:1px solid #2A2F34;border-radius:5px;color:#E6E9EC;font-size:13.5px;outline:none")}
            />
          </label>
          <button onClick={goCampaigns} style={css("padding:12px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 13px Geist,sans-serif;cursor:pointer;margin-top:4px")}>
            Sign in
          </button>
          <button onClick={goLanding} style={css("padding:10px;background:none;border:none;color:#8A9199;font-size:12.5px;cursor:pointer")}>
            Back to site
          </button>
        </div>
      </div>
    </div>
  );
}
