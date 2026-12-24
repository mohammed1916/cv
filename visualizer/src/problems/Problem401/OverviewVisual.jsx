export default function OverviewVisual() {
  return (
    <div className="ov401" role="img" aria-label={"Binary watch times"}>
      <style>{`
.ov401 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov401-title { font-weight: 600; }
.ov401-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov401-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov401-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov401-lit 4.0s infinite; }
.ov401-arr { color: var(--text-dim); }
.ov401-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov401-cap { grid-area: 1 / 1; opacity: 0; animation: ov401-cap 4.0s infinite; }
.ov401-goal { color: var(--primary); font-weight: 600; }
@keyframes ov401-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov401-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov401 .ov401-c, .ov401 .ov401-cap { animation: none; } .ov401 .ov401-cap { opacity: 0; } .ov401 .ov401-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov401-title">{"Binary watch times"}</div>
      <div className="ov401-board">
          <div className="ov401-row"><span className="ov401-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov401-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov401-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov401-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov401-caps">
        <span className="ov401-cap" style={{ animationDelay: "-0.00s" }}>{"Choose lit LEDs"}</span>
        <span className="ov401-cap" style={{ animationDelay: "-2.67s" }}>{"Count hour and minute bits"}</span>
        <span className="ov401-cap" style={{ animationDelay: "-1.33s" }}>{"Keep valid times"}</span>
      </div>
      <div className="ov401-goal">{"Goal: Times with n LEDs"}</div>
    </div>
  );
}
