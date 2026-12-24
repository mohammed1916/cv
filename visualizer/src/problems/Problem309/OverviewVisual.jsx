export default function OverviewVisual() {
  return (
    <div className="ov309" role="img" aria-label={"Stock with cooldown"}>
      <style>{`
.ov309 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov309-title { font-weight: 600; }
.ov309-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov309-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov309-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov309-lit 4.0s infinite; }
.ov309-arr { color: var(--text-dim); }
.ov309-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov309-cap { grid-area: 1 / 1; opacity: 0; animation: ov309-cap 4.0s infinite; }
.ov309-goal { color: var(--primary); font-weight: 600; }
@keyframes ov309-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov309-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov309 .ov309-c, .ov309 .ov309-cap { animation: none; } .ov309 .ov309-cap { opacity: 0; } .ov309 .ov309-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov309-title">{"Stock with cooldown"}</div>
      <div className="ov309-board">
          <div className="ov309-row"><span className="ov309-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov309-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov309-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov309-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov309-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov309-caps">
        <span className="ov309-cap" style={{ animationDelay: "-0.00s" }}>{"Track hold and sold states"}</span>
        <span className="ov309-cap" style={{ animationDelay: "-2.67s" }}>{"Cooldown blocks next buy"}</span>
        <span className="ov309-cap" style={{ animationDelay: "-1.33s" }}>{"Keep best profit"}</span>
      </div>
      <div className="ov309-goal">{"Goal: Maximum profit"}</div>
    </div>
  );
}
