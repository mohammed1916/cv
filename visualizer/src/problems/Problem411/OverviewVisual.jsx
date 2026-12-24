export default function OverviewVisual() {
  return (
    <div className="ov411" role="img" aria-label={"Unique word abbreviation"}>
      <style>{`
.ov411 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov411-title { font-weight: 600; }
.ov411-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov411-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov411-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov411-lit 4.0s infinite; }
.ov411-arr { color: var(--text-dim); }
.ov411-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov411-cap { grid-area: 1 / 1; opacity: 0; animation: ov411-cap 4.0s infinite; }
.ov411-goal { color: var(--primary); font-weight: 600; }
@keyframes ov411-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov411-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov411 .ov411-c, .ov411 .ov411-cap { animation: none; } .ov411 .ov411-cap { opacity: 0; } .ov411 .ov411-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov411-title">{"Unique word abbreviation"}</div>
      <div className="ov411-board">
          <div className="ov411-row"><span className="ov411-c" style={{ animationDelay: "-3.50s" }}>{"i"}</span><span className="ov411-c" style={{ animationDelay: "-3.00s" }}>{"n"}</span><span className="ov411-c" style={{ animationDelay: "-2.50s" }}>{"t"}</span><span className="ov411-c" style={{ animationDelay: "-2.00s" }}>{"e"}</span><span className="ov411-c" style={{ animationDelay: "-1.50s" }}>{"r"}</span></div>
      </div>
      <div className="ov411-caps">
        <span className="ov411-cap" style={{ animationDelay: "-0.00s" }}>{"Start with short form"}</span>
        <span className="ov411-cap" style={{ animationDelay: "-2.67s" }}>{"Check against other words"}</span>
        <span className="ov411-cap" style={{ animationDelay: "-1.33s" }}>{"Extend prefix if clash"}</span>
      </div>
      <div className="ov411-goal">{"Goal: Unique abbreviations"}</div>
    </div>
  );
}
