export default function OverviewVisual() {
  return (
    <div className="ov315" role="img" aria-label={"Smaller numbers after self"}>
      <style>{`
.ov315 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov315-title { font-weight: 600; }
.ov315-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov315-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov315-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov315-lit 4.0s infinite; }
.ov315-arr { color: var(--text-dim); }
.ov315-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov315-cap { grid-area: 1 / 1; opacity: 0; animation: ov315-cap 4.0s infinite; }
.ov315-goal { color: var(--primary); font-weight: 600; }
@keyframes ov315-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov315-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov315 .ov315-c, .ov315 .ov315-cap { animation: none; } .ov315 .ov315-cap { opacity: 0; } .ov315 .ov315-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov315-title">{"Smaller numbers after self"}</div>
      <div className="ov315-board">
          <div className="ov315-row"><span className="ov315-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov315-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov315-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov315-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov315-caps">
        <span className="ov315-cap" style={{ animationDelay: "-0.00s" }}>{"Scan from right"}</span>
        <span className="ov315-cap" style={{ animationDelay: "-2.67s" }}>{"Count smaller values seen"}</span>
        <span className="ov315-cap" style={{ animationDelay: "-1.33s" }}>{"Record count per index"}</span>
      </div>
      <div className="ov315-goal">{"Goal: Smaller later values"}</div>
    </div>
  );
}
