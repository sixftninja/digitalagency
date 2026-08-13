"use client";

import { useReducer } from "react";
import { appReducer, initialAppState } from "@/lib/campaign/reducer";
import Landing from "./Landing";
import Login from "./Login";
import CampaignsList from "./CampaignsList";
import CreateCampaign from "./CreateCampaign";
import Workspace from "./Workspace";

export default function AppShell() {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  switch (state.route) {
    case "landing":
      return <Landing dispatch={dispatch} />;
    case "login":
      return <Login dispatch={dispatch} />;
    case "campaigns":
      return <CampaignsList dispatch={dispatch} />;
    case "create":
      return <CreateCampaign state={state} dispatch={dispatch} />;
    case "workspace":
      return <Workspace state={state} dispatch={dispatch} />;
    default:
      return null;
  }
}
