export default function OverviewVisual() {
  return (
    <div className="ov332" role="img" aria-label={"Itinerary from JFK"}>
      <style>{`
.ov332 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov332-title { font-weight: 600; }
.ov332-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov332-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov332-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov332-lit 4.0s infinite; }
.ov332-arr { color: var(--text-dim); }
.ov332-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov332-cap { grid-area: 1 / 1; opacity: 0; animation: ov332-cap 4.0s infinite; }
.ov332-goal { color: var(--primary); font-weight: 600; }
@keyframes ov332-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov332-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov332 .ov332-c, .ov332 .ov332-cap { animation: none; } .ov332 .ov332-cap { opacity: 0; } .ov332 .ov332-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov332-title">{"Itinerary from JFK"}</div>
      <div className="ov332-board">
          <div className="ov332-row"><span className="ov332-c" style={{ animationDelay: "-3.50s" }}>{"JFK-KUL"}</span><span className="ov332-c" style={{ animationDelay: "-3.00s" }}>{"JFK-NRT"}</span><span className="ov332-c" style={{ animationDelay: "-2.50s" }}>{"NRT-JFK"}</span></div>
      </div>
      <div className="ov332-caps">
        <span className="ov332-cap" style={{ animationDelay: "-0.00s" }}>{"Sort destinations alphabetically"}</span>
        <span className="ov332-cap" style={{ animationDelay: "-2.67s" }}>{"Walk greedily"}</span>
        <span className="ov332-cap" style={{ animationDelay: "-1.33s" }}>{"Backtrack at dead ends"}</span>
      </div>
      <div className="ov332-goal">{"Goal: Smallest valid route"}</div>
    </div>
  );
}
