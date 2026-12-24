export default function OverviewVisual() {
  return (
    <div className="ov398" role="img" aria-label={"Random index of target"}>
      <style>{`
.ov398 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov398-title { font-weight: 600; }
.ov398-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov398-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov398-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov398-lit 4.0s infinite; }
.ov398-arr { color: var(--text-dim); }
.ov398-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov398-cap { grid-area: 1 / 1; opacity: 0; animation: ov398-cap 4.0s infinite; }
.ov398-goal { color: var(--primary); font-weight: 600; }
@keyframes ov398-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov398-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov398 .ov398-c, .ov398 .ov398-cap { animation: none; } .ov398 .ov398-cap { opacity: 0; } .ov398 .ov398-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov398-title">{"Random index of target"}</div>
      <div className="ov398-board">
          <div className="ov398-row"><span className="ov398-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov398-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov398-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov398-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov398-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov398-caps">
        <span className="ov398-cap" style={{ animationDelay: "-0.00s" }}>{"Scan for target"}</span>
        <span className="ov398-cap" style={{ animationDelay: "-2.67s" }}>{"Keep chance for each match"}</span>
        <span className="ov398-cap" style={{ animationDelay: "-1.33s" }}>{"Return selected index"}</span>
      </div>
      <div className="ov398-goal">{"Goal: Random matching index"}</div>
    </div>
  );
}
