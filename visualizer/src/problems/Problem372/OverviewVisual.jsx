export default function OverviewVisual() {
  return (
    <div className="ov372" role="img" aria-label={"Power modulo 1337"}>
      <style>{`
.ov372 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov372-title { font-weight: 600; }
.ov372-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov372-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov372-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov372-lit 4.0s infinite; }
.ov372-arr { color: var(--text-dim); }
.ov372-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov372-cap { grid-area: 1 / 1; opacity: 0; animation: ov372-cap 4.0s infinite; }
.ov372-goal { color: var(--primary); font-weight: 600; }
@keyframes ov372-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov372-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov372 .ov372-c, .ov372 .ov372-cap { animation: none; } .ov372 .ov372-cap { opacity: 0; } .ov372 .ov372-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov372-title">{"Power modulo 1337"}</div>
      <div className="ov372-board">
          <div className="ov372-row"><span className="ov372-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov372-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span><span className="ov372-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov372-caps">
        <span className="ov372-cap" style={{ animationDelay: "-0.00s" }}>{"Reduce exponent digit by digit"}</span>
        <span className="ov372-cap" style={{ animationDelay: "-2.67s" }}>{"Use modular powers"}</span>
        <span className="ov372-cap" style={{ animationDelay: "-1.33s" }}>{"Multiply results mod 1337"}</span>
      </div>
      <div className="ov372-goal">{"Goal: Power mod 1337"}</div>
    </div>
  );
}
