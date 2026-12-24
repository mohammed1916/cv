export default function OverviewVisual() {
  return (
    <div className="ov410" role="img" aria-label={"Split array to minimise max"}>
      <style>{`
.ov410 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov410-title { font-weight: 600; }
.ov410-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov410-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov410-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov410-lit 4.0s infinite; }
.ov410-arr { color: var(--text-dim); }
.ov410-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov410-cap { grid-area: 1 / 1; opacity: 0; animation: ov410-cap 4.0s infinite; }
.ov410-goal { color: var(--primary); font-weight: 600; }
@keyframes ov410-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov410-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov410 .ov410-c, .ov410 .ov410-cap { animation: none; } .ov410 .ov410-cap { opacity: 0; } .ov410 .ov410-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov410-title">{"Split array to minimise max"}</div>
      <div className="ov410-board">
          <div className="ov410-row"><span className="ov410-c" style={{ animationDelay: "-3.50s" }}>{"7"}</span><span className="ov410-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov410-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov410-c" style={{ animationDelay: "-2.00s" }}>{"10"}</span><span className="ov410-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span></div>
      </div>
      <div className="ov410-caps">
        <span className="ov410-cap" style={{ animationDelay: "-0.00s" }}>{"Binary search max sum"}</span>
        <span className="ov410-cap" style={{ animationDelay: "-2.67s" }}>{"Greedily fill parts"}</span>
        <span className="ov410-cap" style={{ animationDelay: "-1.33s" }}>{"Shrink or grow the limit"}</span>
      </div>
      <div className="ov410-goal">{"Goal: Minimum largest part sum"}</div>
    </div>
  );
}
