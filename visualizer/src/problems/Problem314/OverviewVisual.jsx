export default function OverviewVisual() {
  return (
    <div className="ov314" role="img" aria-label={"Vertical order of a tree"}>
      <style>{`
.ov314 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov314-title { font-weight: 600; }
.ov314-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov314-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov314-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov314-lit 4.0s infinite; }
.ov314-arr { color: var(--text-dim); }
.ov314-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov314-cap { grid-area: 1 / 1; opacity: 0; animation: ov314-cap 4.0s infinite; }
.ov314-goal { color: var(--primary); font-weight: 600; }
@keyframes ov314-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov314-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov314 .ov314-c, .ov314 .ov314-cap { animation: none; } .ov314 .ov314-cap { opacity: 0; } .ov314 .ov314-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov314-title">{"Vertical order of a tree"}</div>
      <div className="ov314-board">
          <div className="ov314-row"><span className="ov314-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span></div>
          <div className="ov314-row"><span className="ov314-c" style={{ animationDelay: "-3.00s" }}>{"9"}</span><span className="ov314-c" style={{ animationDelay: "-2.50s" }}>{"20"}</span></div>
          <div className="ov314-row"><span className="ov314-c" style={{ animationDelay: "-2.00s" }}>{"15"}</span><span className="ov314-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span></div>
      </div>
      <div className="ov314-caps">
        <span className="ov314-cap" style={{ animationDelay: "-0.00s" }}>{"Assign column numbers"}</span>
        <span className="ov314-cap" style={{ animationDelay: "-2.67s" }}>{"Left minus one, right plus one"}</span>
        <span className="ov314-cap" style={{ animationDelay: "-1.33s" }}>{"Group by column"}</span>
      </div>
      <div className="ov314-goal">{"Goal: Columns top to bottom"}</div>
    </div>
  );
}
