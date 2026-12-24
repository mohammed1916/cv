export default function OverviewVisual() {
  return (
    <div className="ov320" role="img" aria-label={"Generalised abbreviations"}>
      <style>{`
.ov320 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov320-title { font-weight: 600; }
.ov320-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov320-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov320-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov320-lit 4.0s infinite; }
.ov320-arr { color: var(--text-dim); }
.ov320-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov320-cap { grid-area: 1 / 1; opacity: 0; animation: ov320-cap 4.0s infinite; }
.ov320-goal { color: var(--primary); font-weight: 600; }
@keyframes ov320-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov320-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov320 .ov320-c, .ov320 .ov320-cap { animation: none; } .ov320 .ov320-cap { opacity: 0; } .ov320 .ov320-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov320-title">{"Generalised abbreviations"}</div>
      <div className="ov320-board">
          <div className="ov320-row"><span className="ov320-c" style={{ animationDelay: "-3.50s" }}>{"w"}</span><span className="ov320-c" style={{ animationDelay: "-3.00s" }}>{"o"}</span><span className="ov320-c" style={{ animationDelay: "-2.50s" }}>{"r"}</span><span className="ov320-c" style={{ animationDelay: "-2.00s" }}>{"d"}</span></div>
      </div>
      <div className="ov320-caps">
        <span className="ov320-cap" style={{ animationDelay: "-0.00s" }}>{"Choose kept or replaced letters"}</span>
        <span className="ov320-cap" style={{ animationDelay: "-2.67s" }}>{"Merge runs into counts"}</span>
        <span className="ov320-cap" style={{ animationDelay: "-1.33s" }}>{"List each pattern"}</span>
      </div>
      <div className="ov320-goal">{"Goal: All abbreviations of a word"}</div>
    </div>
  );
}
