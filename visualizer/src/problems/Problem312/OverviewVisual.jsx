export default function OverviewVisual() {
  return (
    <div className="ov312" role="img" aria-label={"Burst balloons"}>
      <style>{`
.ov312 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov312-title { font-weight: 600; }
.ov312-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov312-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov312-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov312-lit 4.0s infinite; }
.ov312-arr { color: var(--text-dim); }
.ov312-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov312-cap { grid-area: 1 / 1; opacity: 0; animation: ov312-cap 4.0s infinite; }
.ov312-goal { color: var(--primary); font-weight: 600; }
@keyframes ov312-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov312-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov312 .ov312-c, .ov312 .ov312-cap { animation: none; } .ov312 .ov312-cap { opacity: 0; } .ov312 .ov312-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov312-title">{"Burst balloons"}</div>
      <div className="ov312-board">
          <div className="ov312-row"><span className="ov312-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov312-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov312-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov312-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov312-caps">
        <span className="ov312-cap" style={{ animationDelay: "-0.00s" }}>{"Pick last balloon to burst"}</span>
        <span className="ov312-cap" style={{ animationDelay: "-2.67s" }}>{"Split into subproblems"}</span>
        <span className="ov312-cap" style={{ animationDelay: "-1.33s" }}>{"Keep best coin total"}</span>
      </div>
      <div className="ov312-goal">{"Goal: Maximum coins"}</div>
    </div>
  );
}
