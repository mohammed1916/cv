export default function OverviewVisual() {
  return (
    <div className="ov396" role="img" aria-label={"Max rotation function"}>
      <style>{`
.ov396 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov396-title { font-weight: 600; }
.ov396-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov396-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov396-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov396-lit 4.0s infinite; }
.ov396-arr { color: var(--text-dim); }
.ov396-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov396-cap { grid-area: 1 / 1; opacity: 0; animation: ov396-cap 4.0s infinite; }
.ov396-goal { color: var(--primary); font-weight: 600; }
@keyframes ov396-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov396-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov396 .ov396-c, .ov396 .ov396-cap { animation: none; } .ov396 .ov396-cap { opacity: 0; } .ov396 .ov396-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov396-title">{"Max rotation function"}</div>
      <div className="ov396-board">
          <div className="ov396-row"><span className="ov396-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov396-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov396-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov396-c" style={{ animationDelay: "-2.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov396-caps">
        <span className="ov396-cap" style={{ animationDelay: "-0.00s" }}>{"Compute first value"}</span>
        <span className="ov396-cap" style={{ animationDelay: "-2.67s" }}>{"Rotate one step"}</span>
        <span className="ov396-cap" style={{ animationDelay: "-1.33s" }}>{"Update sum by shifting"}</span>
      </div>
      <div className="ov396-goal">{"Goal: Maximum rotation value"}</div>
    </div>
  );
}
