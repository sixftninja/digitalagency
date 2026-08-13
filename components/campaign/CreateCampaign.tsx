"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";

export default function CreateCampaign({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const goCampaigns = () => dispatch({ type: "GO", route: "campaigns" });
  const addSources = () => dispatch({ type: "SET", patch: { createStep: "filled" } });
  const createCampaign = () => dispatch({ type: "GO", route: "workspace", extra: { tab: "overview" } });

  const empty = state.createStep === "empty";
  const filled = state.createStep === "filled";

  return (
    <div style={css("min-height:100vh;background:#0B0C0E;display:grid;grid-template-columns:1fr 460px")}>
      <div style={css("display:flex;flex-direction:column;border-right:1px solid #1E2225;min-height:100vh")}>
        <div style={css("flex:none;padding:16px 26px;border-bottom:1px solid #1E2225;display:flex;align-items:center;justify-content:space-between")}>
          <div style={css("display:flex;align-items:center;gap:12px")}>
            <button onClick={goCampaigns} style={css("background:none;border:none;color:#8A9199;font-size:13px;cursor:pointer;padding:0")}>
              ← Campaigns
            </button>
            <span style={css("color:#3E464D")}>/</span>
            <span style={css("font:600 13.5px Geist,sans-serif")}>New campaign</span>
          </div>
          <span style={css("font:500 11.5px 'Geist Mono',monospace;color:#6F767D")}>Draft · not yet created</span>
        </div>
        <div style={css("flex:1;padding:26px;display:flex;flex-direction:column;gap:20px")}>
          <p style={css("margin:0;font:500 17px/1.45 Geist,sans-serif;color:#C3CAD1;max-width:520px")}>
            Tell me what you&apos;re working on. Add a website, brief, proposal, SOW, notes, or anything you already have.
          </p>

          {empty && (
            <div style={css("display:flex;flex-direction:column;gap:12px;max-width:560px")}>
              <div style={css("padding:26px;border:1px dashed #2E3439;border-radius:7px;display:flex;flex-direction:column;gap:12px;align-items:flex-start")}>
                <span style={css("font-size:13px;color:#8A9199")}>
                  Nothing added yet. In the real product you would drop files or paste a domain here.
                </span>
                <button onClick={addSources} style={css("padding:10px 15px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 12.5px Geist,sans-serif;cursor:pointer")}>
                  Add Astral&apos;s brief, proposal, notes and website
                </button>
              </div>
            </div>
          )}

          {filled && (
            <div style={css("display:flex;flex-direction:column;gap:18px")}>
              <div style={css("display:flex;flex-wrap:wrap;gap:8px")}>
                <span style={css("display:inline-flex;align-items:center;gap:7px;padding:6px 10px;background:#16191C;border:1px solid #2A2F34;border-radius:4px;font-size:12px;color:#C3CAD1")}>
                  Astral_Answered_Brief.pdf<span style={css("color:#4ADCA8")}>✓</span>
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:7px;padding:6px 10px;background:#16191C;border:1px solid #2A2F34;border-radius:4px;font-size:12px;color:#C3CAD1")}>
                  Astral_Proposal_Jun20.pdf<span style={css("color:#4ADCA8")}>✓</span>
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:7px;padding:6px 10px;background:#16191C;border:1px solid #2A2F34;border-radius:4px;font-size:12px;color:#C3CAD1")}>
                  Kickoff_Notes_Jun24.docx<span style={css("color:#4ADCA8")}>✓</span>
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:7px;padding:6px 10px;background:#16191C;border:1px solid #2A2F34;border-radius:4px;font:500 12px 'Geist Mono',monospace;color:#C3CAD1")}>
                  astraladhesives.com
                </span>
              </div>
              <div style={css("display:flex;flex-direction:column;gap:14px;max-width:600px")}>
                <div style={css("display:flex;gap:12px")}>
                  <span style={css("flex:none;width:24px;height:24px;border-radius:3px;background:#23272B;display:flex;align-items:center;justify-content:center;font:600 10px Geist,sans-serif;color:#C3CAD1")}>
                    RG
                  </span>
                  <p style={css("margin:0;font-size:13px;line-height:1.6;color:#C3CAD1")}>
                    SEO for Astral Adhesives. Industrial adhesives is the growth area. Proposal and answered
                    brief are attached, plus my kickoff call notes.
                  </p>
                </div>
                <div style={css("display:flex;gap:12px;animation:rise .3s ease both")}>
                  <span style={css("flex:none;width:24px;height:24px;border-radius:3px;background:rgba(110,139,255,.16);display:flex;align-items:center;justify-content:center;font-size:11px;color:#8FA6FF")}>
                    ◆
                  </span>
                  <p style={css("margin:0;font-size:13px;line-height:1.6;color:#C3CAD1")}>
                    Read all four. I&apos;ve extracted 11 confirmed facts, 4 inferences, 3 open questions and 1
                    contradiction. Two things I could not find: the reporting cadence and who signs off on
                    published content.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={css("flex:none;padding:16px 26px 22px;border-top:1px solid #1E2225")}>
          <div style={css("display:flex;align-items:center;gap:12px;padding:12px 14px;background:#131517;border:1px solid #2A2F34;border-radius:6px")}>
            <span style={css("font-size:13px;color:#5E666D;flex:1")}>Add a document, paste notes, or answer a question…</span>
            <span style={css("font-size:13px;color:#6F767D")}>↑</span>
          </div>
        </div>
      </div>

      <div style={css("display:flex;flex-direction:column;background:#0E1012;min-height:100vh")}>
        {empty && (
          <div style={css("flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:40px 22px")}>
            <span style={css("font:600 12.5px Geist,sans-serif;color:#8A9199")}>Campaign context</span>
            <span style={css("font-size:12.5px;line-height:1.6;color:#6F767D")}>
              Empty. Everything DigitalAgency extracts will appear here as structured, sourced, editable
              fields — confirmed, inferred, missing or contradictory.
            </span>
          </div>
        )}

        {filled && (
          <div style={css("flex:1;display:flex;flex-direction:column;animation:fadein .3s ease both")}>
            <div style={css("flex:none;padding:18px 22px;border-bottom:1px solid #1E2225;display:flex;flex-direction:column;gap:10px")}>
              <span style={css("font:600 12.5px Geist,sans-serif")}>Campaign context</span>
              <div style={css("display:flex;flex-wrap:wrap;gap:12px;font:500 11px 'Geist Mono',monospace;color:#8A9199")}>
                <span style={css("display:inline-flex;align-items:center;gap:5px")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#4ADCA8")} />
                  11 confirmed
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:5px")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#8FA6FF")} />
                  4 inferred
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:5px")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#3E464D")} />
                  2 missing
                </span>
                <span style={css("display:inline-flex;align-items:center;gap:5px")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#F0563E")} />
                  1 conflict
                </span>
              </div>
            </div>
            <div style={css("flex:1;padding:18px 22px;display:flex;flex-direction:column;gap:16px")}>
              <div style={css("display:flex;flex-direction:column;gap:9px")}>
                <div style={css("display:flex;align-items:center;gap:10px;padding-bottom:6px;border-bottom:1px solid #1E2225")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#4ADCA8")} />
                  <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#8A9199")}>
                    Confirmed
                  </span>
                </div>
                <div style={css("display:grid;grid-template-columns:104px 1fr;gap:7px 12px;align-items:baseline")}>
                  <span style={css("font-size:11.5px;color:#6F767D")}>Client</span>
                  <span style={css("font-size:12.5px")}>Astral Adhesives</span>
                  <span style={css("font-size:11.5px;color:#6F767D")}>Campaign</span>
                  <span style={css("font-size:12.5px")}>SEO Growth — Industrial Adhesives</span>
                  <span style={css("font-size:11.5px;color:#6F767D")}>Objective</span>
                  <span style={css("font-size:12.5px;line-height:1.5")}>
                    Grow qualified organic demand in high-opportunity industrial adhesive segments
                  </span>
                  <span style={css("font-size:11.5px;color:#6F767D")}>Stakeholders</span>
                  <span style={css("font-size:12.5px;line-height:1.5")}>
                    Digital Marketing Lead — operational contact · CMO — final approver
                  </span>
                  <span style={css("font-size:11.5px;color:#6F767D")}>Commitments</span>
                  <span style={css("font-size:12.5px;line-height:1.5")}>Phase 1 keyword plan requires client approval</span>
                </div>
                <span style={css("display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                  Answered Brief · Jun 24
                </span>
              </div>
              <div style={css("display:flex;flex-direction:column;gap:9px")}>
                <div style={css("display:flex;align-items:center;gap:10px;padding-bottom:6px;border-bottom:1px solid #1E2225")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#8FA6FF")} />
                  <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#8A9199")}>
                    Inferred — confirm or edit
                  </span>
                </div>
                <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:9px 11px;background:#131517;border:1px solid #23272B;border-left:2px solid #6E8BFF;border-radius:0 5px 5px 0")}>
                  <div style={css("display:flex;flex-direction:column;gap:5px")}>
                    <span style={css("font-size:12.5px;line-height:1.5")}>
                      Target segments: manufacturing, construction, automotive assembly
                    </span>
                    <span style={css("display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                      Website · Aug 6
                    </span>
                  </div>
                  <span style={css("flex:none;font-size:11.5px;color:#8FA6FF;cursor:pointer")}>Confirm</span>
                </div>
                <div style={css("display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:9px 11px;background:#131517;border:1px solid #23272B;border-left:2px solid #6E8BFF;border-radius:0 5px 5px 0")}>
                  <div style={css("display:flex;flex-direction:column;gap:5px")}>
                    <span style={css("font-size:12.5px;line-height:1.5")}>
                      Known competitors: Pidilite, 3M India, Sika, Henkel
                    </span>
                    <span style={css("display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                      Proposal · Jun 20
                    </span>
                  </div>
                  <span style={css("flex:none;font-size:11.5px;color:#8FA6FF;cursor:pointer")}>Confirm</span>
                </div>
              </div>
              <div style={css("display:flex;flex-direction:column;gap:9px")}>
                <div style={css("display:flex;align-items:center;gap:10px;padding-bottom:6px;border-bottom:1px solid #1E2225")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#F0563E")} />
                  <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#F0563E")}>
                    Contradiction — review required
                  </span>
                </div>
                <div style={css("border:1px solid rgba(240,86,62,.3);background:rgba(240,86,62,.05);border-radius:5px;padding:11px 12px;display:flex;flex-direction:column;gap:10px")}>
                  <div style={css("display:flex;flex-direction:column;gap:4px")}>
                    <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#8A9199")}>
                      Existing
                    </span>
                    <span style={css("font-size:12.5px;line-height:1.5")}>Dealer-focused content is a high client priority</span>
                    <span style={css("display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                      Proposal · Jun 20
                    </span>
                  </div>
                  <div style={css("display:flex;flex-direction:column;gap:4px;padding-top:9px;border-top:1px solid rgba(240,86,62,.22)")}>
                    <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#8A9199")}>
                      Conflicting
                    </span>
                    <span style={css("font-size:12.5px;line-height:1.5")}>Installer/specifier content is the immediate priority</span>
                    <span style={css("display:inline-flex;align-self:flex-start;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9")}>
                      Kickoff Notes · Jun 24
                    </span>
                  </div>
                  <span style={css("font-size:11.5px;color:#8A9199")}>Carried into Strategy unresolved — resolve it there.</span>
                </div>
              </div>
              <div style={css("display:flex;flex-direction:column;gap:9px")}>
                <div style={css("display:flex;align-items:center;gap:10px;padding-bottom:6px;border-bottom:1px solid #1E2225")}>
                  <span style={css("width:7px;height:7px;border-radius:2px;background:#3E464D")} />
                  <span style={css("font:500 10.5px 'Geist Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#8A9199")}>
                    Missing
                  </span>
                </div>
                <span style={css("font-size:12.5px;color:#6F767D;padding:7px 11px;border:1px dashed #2A2F34;border-radius:5px")}>
                  Reporting cadence — not stated in any document
                </span>
                <span style={css("font-size:12.5px;color:#6F767D;padding:7px 11px;border:1px dashed #2A2F34;border-radius:5px")}>
                  Content sign-off owner — not stated in any document
                </span>
              </div>
            </div>
            <div style={css("flex:none;padding:16px 22px;border-top:1px solid #1E2225;display:flex;align-items:center;gap:12px")}>
              <button onClick={createCampaign} style={css("flex:1;padding:11px;background:#E8EAED;color:#0B0C0E;border:none;border-radius:5px;font:600 12.5px Geist,sans-serif;cursor:pointer")}>
                Create Campaign
              </button>
              <span style={css("font-size:11.5px;color:#6F767D")}>Lands on Overview</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
