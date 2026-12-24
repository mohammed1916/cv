export default function OverviewVisual() {
  return (
    <div className="ov349" role="img" aria-label={"Distinct shared values"}>
      <style>{`
.ov349 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov349-title { font-weight: 600; }
.ov349-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov349-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov349-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov349-lit 4.0s infinite; }
.ov349-arr { color: var(--text-dim); }
.ov349-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov349-cap { grid-area: 1 / 1; opacity: 0; animation: ov349-cap 4.0s infinite; }
.ov349-goal { color: var(--primary); font-weight: 600; }
@keyframes ov349-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov349-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov349 .ov349-c, .ov349 .ov349-cap { animation: none; } .ov349 .ov349-cap { opacity: 0; } .ov349 .ov349-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov349-title">{"Distinct shared values"}</div>
      <div className="ov349-board">
          <div className="ov349-row"><span className="ov349-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov349-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov349-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov349-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
          <div className="ov349-row"><span className="ov349-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov349-c" style={{ animationDelay: "-1.00s" }}>{"2"}</span></div>
      </div>
      <div className="ov349-caps">
        <span className="ov349-cap" style={{ animationDelay: "-0.00s" }}>{"Store first array values"}</span>
        <span className="ov349-cap" style={{ animationDelay: "-2.67s" }}>{"Scan second array"}</span>
        <span className="ov349-cap" style={{ animationDelay: "-1.33s" }}>{"Keep distinct matches"}</span>
      </div>
      <div className="ov349-goal">{"Goal: Distinct shared values"}</div>
    </div>
  );
}
