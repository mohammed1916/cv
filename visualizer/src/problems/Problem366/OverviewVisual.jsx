export default function OverviewVisual() {
  return (
    <div className="ov366" role="img" aria-label={"Collect leaves in rounds"}>
      <style>{`
.ov366 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov366-title { font-weight: 600; }
.ov366-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov366-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov366-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov366-lit 4.0s infinite; }
.ov366-arr { color: var(--text-dim); }
.ov366-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov366-cap { grid-area: 1 / 1; opacity: 0; animation: ov366-cap 4.0s infinite; }
.ov366-goal { color: var(--primary); font-weight: 600; }
@keyframes ov366-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov366-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov366 .ov366-c, .ov366 .ov366-cap { animation: none; } .ov366 .ov366-cap { opacity: 0; } .ov366 .ov366-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov366-title">{"Collect leaves in rounds"}</div>
      <div className="ov366-board">
          <div className="ov366-row"><span className="ov366-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov366-row"><span className="ov366-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov366-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov366-row"><span className="ov366-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov366-caps">
        <span className="ov366-cap" style={{ animationDelay: "-0.00s" }}>{"Collect current leaves"}</span>
        <span className="ov366-cap" style={{ animationDelay: "-2.67s" }}>{"Remove them from tree"}</span>
        <span className="ov366-cap" style={{ animationDelay: "-1.33s" }}>{"Repeat for next round"}</span>
      </div>
      <div className="ov366-goal">{"Goal: Leaves grouped by round"}</div>
    </div>
  );
}
