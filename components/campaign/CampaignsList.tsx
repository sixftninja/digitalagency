"use client";

import type { Dispatch } from "react";
import type { AppAction } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

export default function CampaignsList({ dispatch }: { dispatch: Dispatch<AppAction> }) {
  const goCreate = () => dispatch({ type: "GO", route: "create", extra: { createStep: "empty" } });
  const openAstral = () => dispatch({ type: "GO", route: "workspace", extra: { tab: "overview" } });
  const goLanding = () => dispatch({ type: "GO", route: "landing" });

  return (
    <div style={css("min-height:100vh;background:#0B0C0E")}>
      <div style={css("display:flex;align-items:center;justify-content:space-between;padding:0 32px;height:56px;border-bottom:1px solid #1E2225;background:#0E1012")}>
        <span style={css("font:700 13px/1 Geist,sans-serif;letter-spacing:.14em")}>DigitalAgency</span>
        <div style={css("display:flex;align-items:center;gap:20px;font-size:12.5px;color:#8A9199")}>
          <span style={css("color:#E6E9EC")}>Campaigns</span>
          <span>Settings</span>
          <button onClick={goLanding} style={css("background:none;border:none;color:#8A9199;font-size:12.5px;cursor:pointer")}>
            Sign out
          </button>
          <span style={css("width:26px;height:26px;border-radius:50%;background:#23272B;display:flex;align-items:center;justify-content:center;font:600 11px Geist,sans-serif;color:#C3CAD1")}>
            RG
          </span>
        </div>
      </div>
      <div style={css("max-width:1120px;margin:0 auto;padding:40px 32px 60px;display:flex;flex-direction:column;gap:24px")}>
        <div style={css("display:flex;align-items:flex-end;justify-content:space-between")}>
          <div style={css("display:flex;flex-direction:column;gap:6px")}>
            <h1 style={css("margin:0;font:600 23px/1.2 Geist,sans-serif")}>Campaigns</h1>
            <p style={css("margin:0;font-size:12.5px;color:#8A9199")}>2 active · 1 needs your attention</p>
          </div>
          <button onClick={goCreate} style={css("padding:9px 15px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 12.5px Geist,sans-serif;cursor:pointer")}>
            + New Campaign
          </button>
        </div>
        <div style={css("display:grid;grid-template-columns:1fr 1fr;gap:16px")}>
          <div
            onClick={openAstral}
            style={css("background:#131517;border:1px solid #2E3439;border-radius:7px;padding:20px;display:flex;flex-direction:column;gap:14px;position:relative;cursor:pointer")}
          >
            <div style={css("position:absolute;left:0;top:16px;bottom:16px;width:2px;background:#F2B544")} />
            <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:16px")}>
              <div style={css("display:flex;flex-direction:column;gap:5px")}>
                <span style={css("font:500 11px/1 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#8A9199")}>
                  Astral
                </span>
                <h3 style={css("margin:0;font:600 16px/1.25 Geist,sans-serif")}>SEO Growth — Industrial Adhesives</h3>
              </div>
              <span style={css("flex:none;padding:4px 8px;border-radius:3px;background:rgba(110,139,255,.14);color:#8FA6FF;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase")}>
                Active
              </span>
            </div>
            <div style={css("display:flex;align-items:center;gap:8px;padding:9px 11px;background:rgba(242,181,68,.08);border:1px solid rgba(242,181,68,.25);border-radius:5px")}>
              <span style={css("width:5px;height:5px;border-radius:50%;background:#F2B544")} />
              <span style={css("font-size:12.5px;color:#F2C97D")}>Phase 1 keywords awaiting client approval</span>
            </div>
            <div style={css("display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid #1E2225")}>
              <span style={css("font:500 11.5px 'Geist Mono',monospace;color:#6F767D")}>Last activity 2h ago</span>
              <span style={css("font-size:12px;font-weight:500")}>Open →</span>
            </div>
          </div>
          <div style={css("background:#131517;border:1px solid #23272B;border-radius:7px;padding:20px;display:flex;flex-direction:column;gap:14px;opacity:.75")}>
            <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:16px")}>
              <div style={css("display:flex;flex-direction:column;gap:5px")}>
                <span style={css("font:500 11px/1 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#8A9199")}>
                  The Byke Hotels
                </span>
                <h3 style={css("margin:0;font:600 16px/1.25 Geist,sans-serif")}>Organic Growth 2026</h3>
              </div>
              <span style={css("flex:none;padding:4px 8px;border-radius:3px;background:rgba(52,211,153,.13);color:#4ADCA8;font:600 10px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase")}>
                Monitoring
              </span>
            </div>
            <div style={css("display:flex;align-items:center;gap:8px;padding:9px 11px;background:#16191C;border:1px solid #23272B;border-radius:5px")}>
              <span style={css("width:5px;height:5px;border-radius:50%;background:#3E464D")} />
              <span style={css("font-size:12.5px;color:#8A9199")}>No immediate action</span>
            </div>
            <div style={css("display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid #1E2225")}>
              <span style={css("font:500 11.5px 'Geist Mono',monospace;color:#6F767D")}>Last activity 3d ago</span>
              <span style={css("font-size:12px;color:#6F767D")}>Not in this demo</span>
            </div>
          </div>
          <div
            onClick={goCreate}
            style={css("border:1px dashed #2A2F34;border-radius:7px;padding:20px;display:flex;flex-direction:column;gap:8px;justify-content:center;min-height:150px;cursor:pointer")}
          >
            <span style={css("font:600 13px Geist,sans-serif;color:#8A9199")}>Start a campaign</span>
            <span style={css("font-size:12.5px;line-height:1.5;color:#6F767D;max-width:280px")}>
              Drop a brief, proposal or website and DigitalAgency will build the campaign context with you.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
