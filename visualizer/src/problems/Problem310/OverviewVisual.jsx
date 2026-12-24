export default function OverviewVisual() {
  return (
    <div className="ov310" role="img" aria-label={"Minimum height tree roots"}>
      <style>{`
.ov310 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov310-title { font-weight: 600; }
.ov310-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov310-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov310-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov310-lit 4.0s infinite; }
.ov310-arr { color: var(--text-dim); }
.ov310-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov310-cap { grid-area: 1 / 1; opacity: 0; animation: ov310-cap 4.0s infinite; }
.ov310-goal { color: var(--primary); font-weight: 600; }
@keyframes ov310-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov310-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov310 .ov310-c, .ov310 .ov310-cap { animation: none; } .ov310 .ov310-cap { opacity: 0; } .ov310 .ov310-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov310-title">{"Minimum height tree roots"}</div>
      <div className="ov310-board">
          <div className="ov310-row"><span className="ov310-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov310-row"><span className="ov310-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov310-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov310-row"><span className="ov310-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov310-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov310-caps">
        <span className="ov310-cap" style={{ animationDelay: "-0.00s" }}>{"Trim leaves layer by layer"}</span>
        <span className="ov310-cap" style={{ animationDelay: "-2.67s" }}>{"Each layer removes outer nodes"}</span>
        <span className="ov310-cap" style={{ animationDelay: "-1.33s" }}>{"Remaining centres are roots"}</span>
      </div>
      <div className="ov310-goal">{"Goal: Roots with minimum height"}</div>
    </div>
  );
}
