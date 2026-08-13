"use client";

import type { Dispatch } from "react";
import type { AppAction, AppState } from "@/lib/campaign/reducer";
import { css } from "@/lib/ui/css";
import { CHATS } from "@/lib/campaign/data";

const CHIP_STYLE =
  "display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid #2A2F34;border-radius:4px;background:#16191C;font:500 11px/1.4 'Geist Mono',monospace;color:#98A1A9";

export default function ChatRail({
  state,
  dispatch,
}: {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}) {
  const openRail = () => dispatch({ type: "SET", patch: { rail: true } });
  const closeRail = () => dispatch({ type: "SET", patch: { rail: false } });
  const askCanned = (key: string) => () => dispatch({ type: "ASK_CANNED", key });
  const goNode = (nodeId: string) => () => dispatch({ type: "OPEN_NODE", nodeId });

  if (!state.rail) {
    return (
      <div style={css("border-left:1px solid #1E2225;background:#0E1012;display:flex;flex-direction:column;align-items:center;padding-top:16px")}>
        <button onClick={openRail} style={css("width:30px;height:30px;background:#131517;border:1px solid #2A2F34;border-radius:5px;color:#C3CAD1;font-size:13px;cursor:pointer")}>
          ‹
        </button>
      </div>
    );
  }

  const askedKeys = new Set(state.chat.map((e) => e.key));
  const prompts = CHATS.filter((c) => !askedKeys.has(c.key));

  return (
    <div style={css("border-left:1px solid #1E2225;background:#0E1012;display:flex;flex-direction:column;min-height:0")}>
      <div style={css("flex:none;padding:14px 18px;border-bottom:1px solid #1E2225;display:flex;align-items:center;justify-content:space-between")}>
        <div style={css("display:flex;flex-direction:column;gap:3px")}>
          <span style={css("font:600 12px Geist,sans-serif")}>Campaign chat</span>
          <span style={css("font-size:11px;color:#6F767D")}>Reasons across the whole campaign</span>
        </div>
        <button onClick={closeRail} style={css("background:none;border:none;color:#6F767D;font-size:15px;cursor:pointer;padding:0")}>
          ›
        </button>
      </div>
      <div style={css("flex:1;overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:16px")}>
        {state.chat.length === 0 && (
          <span style={css("font-size:12.5px;line-height:1.6;color:#6F767D")}>
            Ask about strategy, evidence, dependencies or what is workable right now. Answers cite the
            campaign&apos;s own artifacts and can open the node they refer to.
          </span>
        )}
        {state.chat.map((entry, i) => (
          <div key={`${entry.key}-${i}`} style={css("display:flex;flex-direction:column;gap:14px")}>
            <div style={css("display:flex;flex-direction:column;gap:6px;align-items:flex-end")}>
              <span style={css("max-width:250px;padding:9px 11px;background:#1C2024;border-radius:6px 6px 2px 6px;font-size:12.5px;line-height:1.5;color:#E6E9EC")}>
                {entry.q}
              </span>
            </div>
            <div style={css("display:flex;flex-direction:column;gap:8px;animation:rise .25s ease both")}>
              <span style={css("font-size:12.5px;line-height:1.7;color:#C3CAD1")}>{entry.a}</span>
              {!!entry.pills?.length && (
                <div style={css("display:flex;flex-wrap:wrap;gap:6px")}>
                  {entry.pills.map((pill) => (
                    <span key={pill} style={css(CHIP_STYLE)}>
                      {pill}
                    </span>
                  ))}
                </div>
              )}
              {entry.link && (
                <span onClick={goNode(entry.link[1])} style={css("align-self:flex-start;font-size:11.5px;color:#8FA6FF;cursor:pointer")}>
                  {entry.link[0]} →
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={css("flex:none;padding:12px 18px 14px;border-top:1px solid #1E2225;display:flex;flex-direction:column;gap:9px")}>
        <div style={css("display:flex;flex-direction:column;gap:6px")}>
          {prompts.map((p) => (
            <button
              key={p.key}
              onClick={askCanned(p.key)}
              style={css("text-align:left;padding:7px 10px;background:#131517;border:1px solid #2A2F34;border-radius:4px;color:#C3CAD1;font-size:11.5px;cursor:pointer")}
            >
              {p.q}
            </button>
          ))}
        </div>
        <div style={css("display:flex;align-items:center;gap:10px;padding:10px 12px;background:#131517;border:1px solid #2A2F34;border-radius:5px")}>
          <span style={css("flex:1;font-size:12.5px;color:#5E666D")}>Ask or instruct…</span>
          <span style={css("font-size:12px;color:#6F767D")}>↑</span>
        </div>
      </div>
    </div>
  );
}
