export default function OverviewVisual() {
  return (
    <div className="ov395" role="img" aria-label={"Substring with k repeats"}>
      <style>{`
.ov395 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov395-title { font-weight: 600; }
.ov395-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov395-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov395-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov395-lit 4.0s infinite; }
.ov395-arr { color: var(--text-dim); }
.ov395-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov395-cap { grid-area: 1 / 1; opacity: 0; animation: ov395-cap 4.0s infinite; }
.ov395-goal { color: var(--primary); font-weight: 600; }
@keyframes ov395-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov395-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov395 .ov395-c, .ov395 .ov395-cap { animation: none; } .ov395 .ov395-cap { opacity: 0; } .ov395 .ov395-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov395-title">{"Substring with k repeats"}</div>
      <div className="ov395-board">
          <div className="ov395-row"><span className="ov395-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov395-c" style={{ animationDelay: "-3.00s" }}>{"a"}</span><span className="ov395-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span><span className="ov395-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span></div>
      </div>
      <div className="ov395-caps">
        <span className="ov395-cap" style={{ animationDelay: "-0.00s" }}>{"Split at rare letters"}</span>
        <span className="ov395-cap" style={{ animationDelay: "-2.67s" }}>{"Recurse into valid parts"}</span>
        <span className="ov395-cap" style={{ animationDelay: "-1.33s" }}>{"Return longest length"}</span>
      </div>
      <div className="ov395-goal">{"Goal: Longest valid substring"}</div>
    </div>
  );
}
