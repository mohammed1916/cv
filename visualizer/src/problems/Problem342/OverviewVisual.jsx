export default function OverviewVisual() {
  return (
    <div className="ov342" role="img" aria-label={"Power of four check"}>
      <style>{`
.ov342 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov342-title { font-weight: 600; }
.ov342-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov342-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov342-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov342-lit 4.0s infinite; }
.ov342-arr { color: var(--text-dim); }
.ov342-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov342-cap { grid-area: 1 / 1; opacity: 0; animation: ov342-cap 4.0s infinite; }
.ov342-goal { color: var(--primary); font-weight: 600; }
@keyframes ov342-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov342-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov342 .ov342-c, .ov342 .ov342-cap { animation: none; } .ov342 .ov342-cap { opacity: 0; } .ov342 .ov342-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov342-title">{"Power of four check"}</div>
      <div className="ov342-board">
          <div className="ov342-row"><span className="ov342-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov342-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov342-c" style={{ animationDelay: "-2.50s" }}>{"16"}</span></div>
      </div>
      <div className="ov342-caps">
        <span className="ov342-cap" style={{ animationDelay: "-0.00s" }}>{"Divide by four"}</span>
        <span className="ov342-cap" style={{ animationDelay: "-2.67s" }}>{"Check remainder zero"}</span>
        <span className="ov342-cap" style={{ animationDelay: "-1.33s" }}>{"Reach exactly one"}</span>
      </div>
      <div className="ov342-goal">{"Goal: Power of four?"}</div>
    </div>
  );
}
