export default function OverviewVisual() {
  return (
    <div className="ov295" role="img" aria-label={"Running median"}>
      <style>{`
.ov295 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov295-title { font-weight: 600; }
.ov295-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov295-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov295-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov295-lit 4.0s infinite; }
.ov295-arr { color: var(--text-dim); }
.ov295-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov295-cap { grid-area: 1 / 1; opacity: 0; animation: ov295-cap 4.0s infinite; }
.ov295-goal { color: var(--primary); font-weight: 600; }
@keyframes ov295-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov295-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov295 .ov295-c, .ov295 .ov295-cap { animation: none; } .ov295 .ov295-cap { opacity: 0; } .ov295 .ov295-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov295-title">{"Running median"}</div>
      <div className="ov295-board">
          <div className="ov295-row"><span className="ov295-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov295-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov295-c" style={{ animationDelay: "-2.50s" }}>{"8"}</span><span className="ov295-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov295-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span></div>
      </div>
      <div className="ov295-caps">
        <span className="ov295-cap" style={{ animationDelay: "-0.00s" }}>{"Keep low max-heap"}</span>
        <span className="ov295-cap" style={{ animationDelay: "-2.67s" }}>{"Keep high min-heap"}</span>
        <span className="ov295-cap" style={{ animationDelay: "-1.33s" }}>{"Median from heap tops"}</span>
      </div>
      <div className="ov295-goal">{"Goal: Running median"}</div>
    </div>
  );
}
