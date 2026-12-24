export default function OverviewVisual() {
  return (
    <div className="ov292" role="img" aria-label={"Nim with three removals"}>
      <style>{`
.ov292 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov292-title { font-weight: 600; }
.ov292-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov292-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov292-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov292-lit 4.0s infinite; }
.ov292-arr { color: var(--text-dim); }
.ov292-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov292-cap { grid-area: 1 / 1; opacity: 0; animation: ov292-cap 4.0s infinite; }
.ov292-goal { color: var(--primary); font-weight: 600; }
@keyframes ov292-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov292-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov292 .ov292-c, .ov292 .ov292-cap { animation: none; } .ov292 .ov292-cap { opacity: 0; } .ov292 .ov292-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov292-title">{"Nim with three removals"}</div>
      <div className="ov292-board">
          <div className="ov292-row"><span className="ov292-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov292-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov292-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov292-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov292-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov292-caps">
        <span className="ov292-cap" style={{ animationDelay: "-0.00s" }}>{"Count stones left"}</span>
        <span className="ov292-cap" style={{ animationDelay: "-2.67s" }}>{"Losing when multiple of four"}</span>
        <span className="ov292-cap" style={{ animationDelay: "-1.33s" }}>{"Mirror the opponent"}</span>
      </div>
      <div className="ov292-goal">{"Goal: First player wins?"}</div>
    </div>
  );
}
