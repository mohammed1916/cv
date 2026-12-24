export default function OverviewVisual() {
  return (
    <div className="ov274" role="img" aria-label={"H-index unsorted"}>
      <style>{`
.ov274 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov274-title { font-weight: 600; }
.ov274-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov274-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov274-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov274-lit 4.0s infinite; }
.ov274-arr { color: var(--text-dim); }
.ov274-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov274-cap { grid-area: 1 / 1; opacity: 0; animation: ov274-cap 4.0s infinite; }
.ov274-goal { color: var(--primary); font-weight: 600; }
@keyframes ov274-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov274-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov274 .ov274-c, .ov274 .ov274-cap { animation: none; } .ov274 .ov274-cap { opacity: 0; } .ov274 .ov274-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov274-title">{"H-index unsorted"}</div>
      <div className="ov274-board">
          <div className="ov274-row"><span className="ov274-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov274-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov274-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov274-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov274-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov274-caps">
        <span className="ov274-cap" style={{ animationDelay: "-0.00s" }}>{"Sort counts descending"}</span>
        <span className="ov274-cap" style={{ animationDelay: "-2.67s" }}>{"Find largest h with h values"}</span>
        <span className="ov274-cap" style={{ animationDelay: "-1.33s" }}>{"Count ranks"}</span>
      </div>
      <div className="ov274-goal">{"Goal: h-index"}</div>
    </div>
  );
}
