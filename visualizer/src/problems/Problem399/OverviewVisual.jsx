export default function OverviewVisual() {
  return (
    <div className="ov399" role="img" aria-label={"Evaluate ratio queries"}>
      <style>{`
.ov399 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov399-title { font-weight: 600; }
.ov399-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov399-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov399-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov399-lit 4.0s infinite; }
.ov399-arr { color: var(--text-dim); }
.ov399-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov399-cap { grid-area: 1 / 1; opacity: 0; animation: ov399-cap 4.0s infinite; }
.ov399-goal { color: var(--primary); font-weight: 600; }
@keyframes ov399-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov399-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov399 .ov399-c, .ov399 .ov399-cap { animation: none; } .ov399 .ov399-cap { opacity: 0; } .ov399 .ov399-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov399-title">{"Evaluate ratio queries"}</div>
      <div className="ov399-board">
          <div className="ov399-row"><span className="ov399-c" style={{ animationDelay: "-3.50s" }}>{"a-b:2"}</span><span className="ov399-c" style={{ animationDelay: "-3.00s" }}>{"b-c:3"}</span></div>
      </div>
      <div className="ov399-caps">
        <span className="ov399-cap" style={{ animationDelay: "-0.00s" }}>{"Build ratio graph"}</span>
        <span className="ov399-cap" style={{ animationDelay: "-2.67s" }}>{"Multiply along path"}</span>
        <span className="ov399-cap" style={{ animationDelay: "-1.33s" }}>{"Return -1 if unknown"}</span>
      </div>
      <div className="ov399-goal">{"Goal: Query ratios"}</div>
    </div>
  );
}
