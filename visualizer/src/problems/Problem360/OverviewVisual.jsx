export default function OverviewVisual() {
  return (
    <div className="ov360" role="img" aria-label={"Sort transformed quadratic"}>
      <style>{`
.ov360 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov360-title { font-weight: 600; }
.ov360-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov360-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov360-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov360-lit 4.0s infinite; }
.ov360-arr { color: var(--text-dim); }
.ov360-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov360-cap { grid-area: 1 / 1; opacity: 0; animation: ov360-cap 4.0s infinite; }
.ov360-goal { color: var(--primary); font-weight: 600; }
@keyframes ov360-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov360-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov360 .ov360-c, .ov360 .ov360-cap { animation: none; } .ov360 .ov360-cap { opacity: 0; } .ov360 .ov360-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov360-title">{"Sort transformed quadratic"}</div>
      <div className="ov360-board">
          <div className="ov360-row"><span className="ov360-c" style={{ animationDelay: "-3.50s" }}>{"-4"}</span><span className="ov360-c" style={{ animationDelay: "-3.00s" }}>{"-2"}</span><span className="ov360-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov360-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov360-caps">
        <span className="ov360-cap" style={{ animationDelay: "-0.00s" }}>{"Apply the quadratic to each value"}</span>
        <span className="ov360-cap" style={{ animationDelay: "-2.67s" }}>{"Ends give largest values for a above 0"}</span>
        <span className="ov360-cap" style={{ animationDelay: "-1.33s" }}>{"Merge from both ends"}</span>
      </div>
      <div className="ov360-goal">{"Goal: Sorted transformed values"}</div>
    </div>
  );
}
