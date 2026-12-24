export default function OverviewVisual() {
  return (
    <div className="ov269" role="img" aria-label={"Alien letter order"}>
      <style>{`
.ov269 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov269-title { font-weight: 600; }
.ov269-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov269-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov269-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov269-lit 4.0s infinite; }
.ov269-arr { color: var(--text-dim); }
.ov269-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov269-cap { grid-area: 1 / 1; opacity: 0; animation: ov269-cap 4.0s infinite; }
.ov269-goal { color: var(--primary); font-weight: 600; }
@keyframes ov269-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov269-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov269 .ov269-c, .ov269 .ov269-cap { animation: none; } .ov269 .ov269-cap { opacity: 0; } .ov269 .ov269-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov269-title">{"Alien letter order"}</div>
      <div className="ov269-board">
          <div className="ov269-row"><span className="ov269-c" style={{ animationDelay: "-3.50s" }}>{"wrt"}</span><span className="ov269-c" style={{ animationDelay: "-3.00s" }}>{"wrf"}</span><span className="ov269-c" style={{ animationDelay: "-2.50s" }}>{"er"}</span><span className="ov269-c" style={{ animationDelay: "-2.00s" }}>{"ett"}</span><span className="ov269-c" style={{ animationDelay: "-1.50s" }}>{"rftt"}</span></div>
      </div>
      <div className="ov269-caps">
        <span className="ov269-cap" style={{ animationDelay: "-0.00s" }}>{"Compare adjacent words"}</span>
        <span className="ov269-cap" style={{ animationDelay: "-2.67s" }}>{"First difference gives an edge"}</span>
        <span className="ov269-cap" style={{ animationDelay: "-1.33s" }}>{"Topological order out"}</span>
      </div>
      <div className="ov269-goal">{"Goal: Letter order"}</div>
    </div>
  );
}
