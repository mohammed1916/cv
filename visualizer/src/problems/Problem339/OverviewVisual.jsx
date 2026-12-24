export default function OverviewVisual() {
  return (
    <div className="ov339" role="img" aria-label={"Nested list depth sum"}>
      <style>{`
.ov339 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov339-title { font-weight: 600; }
.ov339-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov339-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov339-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov339-lit 4.0s infinite; }
.ov339-arr { color: var(--text-dim); }
.ov339-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov339-cap { grid-area: 1 / 1; opacity: 0; animation: ov339-cap 4.0s infinite; }
.ov339-goal { color: var(--primary); font-weight: 600; }
@keyframes ov339-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov339-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov339 .ov339-c, .ov339 .ov339-cap { animation: none; } .ov339 .ov339-cap { opacity: 0; } .ov339 .ov339-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov339-title">{"Nested list depth sum"}</div>
      <div className="ov339-board">
          <div className="ov339-row"><span className="ov339-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov339-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov339-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov339-caps">
        <span className="ov339-cap" style={{ animationDelay: "-0.00s" }}>{"Descend one level each step"}</span>
        <span className="ov339-cap" style={{ animationDelay: "-2.67s" }}>{"Multiply by depth"}</span>
        <span className="ov339-cap" style={{ animationDelay: "-1.33s" }}>{"Sum all weights"}</span>
      </div>
      <div className="ov339-goal">{"Goal: Depth weighted sum"}</div>
    </div>
  );
}
