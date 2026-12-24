export default function OverviewVisual() {
  return (
    <div className="ov377" role="img" aria-label={"Ordered sums to target"}>
      <style>{`
.ov377 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov377-title { font-weight: 600; }
.ov377-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov377-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov377-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov377-lit 4.0s infinite; }
.ov377-arr { color: var(--text-dim); }
.ov377-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov377-cap { grid-area: 1 / 1; opacity: 0; animation: ov377-cap 4.0s infinite; }
.ov377-goal { color: var(--primary); font-weight: 600; }
@keyframes ov377-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov377-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov377 .ov377-c, .ov377 .ov377-cap { animation: none; } .ov377 .ov377-cap { opacity: 0; } .ov377 .ov377-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov377-title">{"Ordered sums to target"}</div>
      <div className="ov377-board">
          <div className="ov377-row"><span className="ov377-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov377-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov377-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov377-caps">
        <span className="ov377-cap" style={{ animationDelay: "-0.00s" }}>{"Build totals step by step"}</span>
        <span className="ov377-cap" style={{ animationDelay: "-2.67s" }}>{"Add each number's count"}</span>
        <span className="ov377-cap" style={{ animationDelay: "-1.33s" }}>{"Order matters"}</span>
      </div>
      <div className="ov377-goal">{"Goal: Count ordered sequences"}</div>
    </div>
  );
}
