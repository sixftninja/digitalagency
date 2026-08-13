"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState, WorkspaceTab } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import Overview from "./Overview";
import GraphCanvas from "./GraphCanvas";
import MonitoringDashboard from "./MonitoringDashboard";
import ChatRail from "./ChatRail";
import NodePanel from "./NodePanel";
import ArtifactModal from "./ArtifactModal";
import ContextDrawer from "./ContextDrawer";
import ImpactModal from "./ImpactModal";

function tabStyle(active: boolean) {
  return css(
    `padding:0 14px;height:44px;background:none;border:none;border-bottom:2px solid ${
      active ? "#E8EAED" : "transparent"
    };color:${active ? "#E6E9EC" : "#8A9199"};font:${active ? "600" : "500"} 12.5px Geist,sans-serif;cursor:pointer`
  );
}

export default function Workspace({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const goCampaigns = () => dispatch({ type: "GO", route: "campaigns" });
  const openContext = () => dispatch({ type: "SET", patch: { overlay: "context" } });
  const goTab = (tab: WorkspaceTab) => () => dispatch({ type: "SET", patch: { tab, overlay: null } });

  const panelOpen = state.tab === "graph" && !!state.graphSel;

  return (
    <div style={css("height:100vh;display:flex;flex-direction:column;background:#0B0C0E;position:relative;overflow:hidden")}>
      <div style={css("flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 24px;height:52px;border-bottom:1px solid #1E2225;background:#0E1012")}>
        <div style={css("display:flex;align-items:center;gap:12px")}>
          <button onClick={goCampaigns} style={css("background:none;border:none;padding:0;font:700 12.5px/1 Geist,sans-serif;letter-spacing:.14em;color:#E6E9EC;cursor:pointer")}>
            DigitalAgency
          </button>
          <span style={css("color:#3E464D")}>/</span>
          <span style={css("font-size:12.5px;color:#8A9199")}>Astral</span>
          <span style={css("color:#3E464D")}>/</span>
          <span style={css("font-size:12.5px;font-weight:600")}>SEO Growth — Industrial &amp; Construction</span>
          <span style={css("padding:3px 7px;border-radius:3px;background:rgba(110,139,255,.14);color:#8FA6FF;font:600 9.5px/1 Geist,sans-serif;letter-spacing:.07em;text-transform:uppercase")}>
            Active
          </span>
        </div>
        <div style={css("display:flex;align-items:center;gap:14px;font-size:12px;color:#8A9199")}>
          <button onClick={openContext} style={css("background:none;border:1px solid #2A2F34;border-radius:4px;padding:5px 10px;color:#C3CAD1;font-size:11.5px;cursor:pointer")}>
            Context
          </button>
          <button onClick={goCampaigns} style={css("background:none;border:none;color:#8A9199;font-size:12px;cursor:pointer")}>
            Exit
          </button>
          <span style={css("width:24px;height:24px;border-radius:50%;background:#23272B;display:flex;align-items:center;justify-content:center;font:600 10px Geist,sans-serif;color:#C3CAD1")}>
            RG
          </span>
        </div>
      </div>

      <div style={css("flex:none;display:flex;align-items:center;gap:2px;padding:0 24px;height:44px;border-bottom:1px solid #1E2225")}>
        <button onClick={goTab("overview")} style={tabStyle(state.tab === "overview")}>
          Overview
        </button>
        <button onClick={goTab("graph")} style={tabStyle(state.tab === "graph")}>
          Campaign Canvas
        </button>
        <button onClick={goTab("monitoring")} style={tabStyle(state.tab === "monitoring")}>
          Monitoring
        </button>
      </div>

      <div style={css(`flex:1;display:grid;grid-template-columns:${state.rail ? "1fr 340px" : "1fr 54px"};min-height:0`)}>
        <div style={css("overflow:auto;padding:26px 28px 60px")}>
          {state.tab === "overview" && <Overview state={state} dispatch={dispatch} />}
          {state.tab === "graph" && <GraphCanvas state={state} dispatch={dispatch} />}
          {state.tab === "monitoring" && <MonitoringDashboard state={state} dispatch={dispatch} />}
        </div>
        <ChatRail state={state} dispatch={dispatch} />
      </div>

      {panelOpen && <NodePanel state={state} dispatch={dispatch} />}
      {state.overlay === "artifact" && <ArtifactModal state={state} dispatch={dispatch} />}
      {state.overlay === "context" && <ContextDrawer dispatch={dispatch} />}
      {state.overlay === "impact" && <ImpactModal dispatch={dispatch} />}
    </div>
  );
}
