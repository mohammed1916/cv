export default function OverviewVisual() {
  return (
    <div className="ov251" role="img" aria-label={"Flatten a 2D vector"}>
      <style>{`
.ov251 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov251-title { font-weight: 600; }
.ov251-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov251-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov251-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov251-lit 4.0s infinite; }
.ov251-arr { color: var(--text-dim); }
.ov251-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov251-cap { grid-area: 1 / 1; opacity: 0; animation: ov251-cap 4.0s infinite; }
.ov251-goal { color: var(--primary); font-weight: 600; }
@keyframes ov251-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov251-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov251 .ov251-c, .ov251 .ov251-cap { animation: none; } .ov251 .ov251-cap { opacity: 0; } .ov251 .ov251-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov251-title">{"Flatten a 2D vector"}</div>
      <div className="ov251-board">
          <div className="ov251-row"><span className="ov251-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov251-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span></div>
          <div className="ov251-row"><span className="ov251-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov251-row"><span className="ov251-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov251-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov251-c" style={{ animationDelay: "-1.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov251-caps">
        <span className="ov251-cap" style={{ animationDelay: "-0.00s" }}>{"Move to current row"}</span>
        <span className="ov251-cap" style={{ animationDelay: "-2.67s" }}>{"Return next value"}</span>
        <span className="ov251-cap" style={{ animationDelay: "-1.33s" }}>{"Skip empty rows"}</span>
      </div>
      <div className="ov251-goal">{"Goal: Iterate row by row"}</div>
    </div>
  );
}
