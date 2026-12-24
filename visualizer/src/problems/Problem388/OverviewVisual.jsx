export default function OverviewVisual() {
  return (
    <div className="ov388" role="img" aria-label={"Longest file path"}>
      <style>{`
.ov388 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov388-title { font-weight: 600; }
.ov388-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov388-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov388-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov388-lit 4.0s infinite; }
.ov388-arr { color: var(--text-dim); }
.ov388-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov388-cap { grid-area: 1 / 1; opacity: 0; animation: ov388-cap 4.0s infinite; }
.ov388-goal { color: var(--primary); font-weight: 600; }
@keyframes ov388-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov388-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov388 .ov388-c, .ov388 .ov388-cap { animation: none; } .ov388 .ov388-cap { opacity: 0; } .ov388 .ov388-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov388-title">{"Longest file path"}</div>
      <div className="ov388-board">
          <div className="ov388-row"><span className="ov388-c" style={{ animationDelay: "-3.50s" }}>{"dir"}</span><span className="ov388-c" style={{ animationDelay: "-3.00s" }}>{"sub"}</span><span className="ov388-c" style={{ animationDelay: "-2.50s" }}>{"file.ext"}</span></div>
      </div>
      <div className="ov388-caps">
        <span className="ov388-cap" style={{ animationDelay: "-0.00s" }}>{"Track path length per depth"}</span>
        <span className="ov388-cap" style={{ animationDelay: "-2.67s" }}>{"Add name and slash"}</span>
        <span className="ov388-cap" style={{ animationDelay: "-1.33s" }}>{"Keep longest file path"}</span>
      </div>
      <div className="ov388-goal">{"Goal: Longest file path length"}</div>
    </div>
  );
}
