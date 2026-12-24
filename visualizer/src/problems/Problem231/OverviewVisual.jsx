export default function OverviewVisual() {
  return (
    <div className="ov231" role="img" aria-label={"Power of two check"}>
      <style>{`
.ov231 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov231-title { font-weight: 600; }
.ov231-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov231-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov231-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov231-lit 4.0s infinite; }
.ov231-arr { color: var(--text-dim); }
.ov231-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov231-cap { grid-area: 1 / 1; opacity: 0; animation: ov231-cap 4.0s infinite; }
.ov231-goal { color: var(--primary); font-weight: 600; }
@keyframes ov231-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov231-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov231 .ov231-c, .ov231 .ov231-cap { animation: none; } .ov231 .ov231-cap { opacity: 0; } .ov231 .ov231-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov231-title">{"Power of two check"}</div>
      <div className="ov231-board">
          <div className="ov231-row"><span className="ov231-c" style={{ animationDelay: "-3.50s" }}>{"16"}</span></div>
      </div>
      <div className="ov231-caps">
        <span className="ov231-cap" style={{ animationDelay: "-0.00s" }}>{"Divide by two"}</span>
        <span className="ov231-cap" style={{ animationDelay: "-2.67s" }}>{"Check each step is even"}</span>
        <span className="ov231-cap" style={{ animationDelay: "-1.33s" }}>{"Reach exactly one"}</span>
      </div>
      <div className="ov231-goal">{"Goal: True or false"}</div>
    </div>
  );
}
