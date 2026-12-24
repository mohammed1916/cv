export default function OverviewVisual() {
  return (
    <div className="ov337" role="img" aria-label={"Rob a tree of houses"}>
      <style>{`
.ov337 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov337-title { font-weight: 600; }
.ov337-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov337-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov337-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov337-lit 4.0s infinite; }
.ov337-arr { color: var(--text-dim); }
.ov337-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov337-cap { grid-area: 1 / 1; opacity: 0; animation: ov337-cap 4.0s infinite; }
.ov337-goal { color: var(--primary); font-weight: 600; }
@keyframes ov337-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov337-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov337 .ov337-c, .ov337 .ov337-cap { animation: none; } .ov337 .ov337-cap { opacity: 0; } .ov337 .ov337-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov337-title">{"Rob a tree of houses"}</div>
      <div className="ov337-board">
          <div className="ov337-row"><span className="ov337-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span></div>
          <div className="ov337-row"><span className="ov337-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov337-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span></div>
          <div className="ov337-row"><span className="ov337-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov337-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov337-caps">
        <span className="ov337-cap" style={{ animationDelay: "-0.00s" }}>{"Compare take vs skip"}</span>
        <span className="ov337-cap" style={{ animationDelay: "-2.67s" }}>{"Children must be skipped if taken"}</span>
        <span className="ov337-cap" style={{ animationDelay: "-1.33s" }}>{"Keep best total"}</span>
      </div>
      <div className="ov337-goal">{"Goal: Max loot on tree"}</div>
    </div>
  );
}
