export default function OverviewVisual() {
  return (
    <div className="ov257" role="img" aria-label={"All root-to-leaf paths"}>
      <style>{`
.ov257 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov257-title { font-weight: 600; }
.ov257-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov257-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov257-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov257-lit 4.0s infinite; }
.ov257-arr { color: var(--text-dim); }
.ov257-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov257-cap { grid-area: 1 / 1; opacity: 0; animation: ov257-cap 4.0s infinite; }
.ov257-goal { color: var(--primary); font-weight: 600; }
@keyframes ov257-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov257-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov257 .ov257-c, .ov257 .ov257-cap { animation: none; } .ov257 .ov257-cap { opacity: 0; } .ov257 .ov257-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov257-title">{"All root-to-leaf paths"}</div>
      <div className="ov257-board">
          <div className="ov257-row"><span className="ov257-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov257-row"><span className="ov257-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov257-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov257-row"><span className="ov257-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov257-caps">
        <span className="ov257-cap" style={{ animationDelay: "-0.00s" }}>{"Walk root to leaves"}</span>
        <span className="ov257-cap" style={{ animationDelay: "-2.67s" }}>{"Append each node value"}</span>
        <span className="ov257-cap" style={{ animationDelay: "-1.33s" }}>{"Emit one path per leaf"}</span>
      </div>
      <div className="ov257-goal">{"Goal: Paths joined by arrows"}</div>
    </div>
  );
}
