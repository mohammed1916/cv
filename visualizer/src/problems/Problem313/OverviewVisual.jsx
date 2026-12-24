export default function OverviewVisual() {
  return (
    <div className="ov313" role="img" aria-label={"Super ugly numbers"}>
      <style>{`
.ov313 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov313-title { font-weight: 600; }
.ov313-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov313-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov313-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov313-lit 4.0s infinite; }
.ov313-arr { color: var(--text-dim); }
.ov313-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov313-cap { grid-area: 1 / 1; opacity: 0; animation: ov313-cap 4.0s infinite; }
.ov313-goal { color: var(--primary); font-weight: 600; }
@keyframes ov313-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov313-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov313 .ov313-c, .ov313 .ov313-cap { animation: none; } .ov313 .ov313-cap { opacity: 0; } .ov313 .ov313-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov313-title">{"Super ugly numbers"}</div>
      <div className="ov313-board">
          <div className="ov313-row"><span className="ov313-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov313-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov313-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov313-c" style={{ animationDelay: "-2.00s" }}>{"7"}</span><span className="ov313-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span><span className="ov313-c" style={{ animationDelay: "-1.00s" }}>{"13"}</span></div>
      </div>
      <div className="ov313-caps">
        <span className="ov313-cap" style={{ animationDelay: "-0.00s" }}>{"Keep pointer per prime"}</span>
        <span className="ov313-cap" style={{ animationDelay: "-2.67s" }}>{"Multiply each prime by a value"}</span>
        <span className="ov313-cap" style={{ animationDelay: "-1.33s" }}>{"Take smallest new value"}</span>
      </div>
      <div className="ov313-goal">{"Goal: nth super ugly number"}</div>
    </div>
  );
}
