export default function OverviewVisual() {
  return (
    <div className="ov288" role="img" aria-label={"Unique abbreviations"}>
      <style>{`
.ov288 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov288-title { font-weight: 600; }
.ov288-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov288-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov288-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov288-lit 4.0s infinite; }
.ov288-arr { color: var(--text-dim); }
.ov288-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov288-cap { grid-area: 1 / 1; opacity: 0; animation: ov288-cap 4.0s infinite; }
.ov288-goal { color: var(--primary); font-weight: 600; }
@keyframes ov288-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov288-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov288 .ov288-c, .ov288 .ov288-cap { animation: none; } .ov288 .ov288-cap { opacity: 0; } .ov288 .ov288-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov288-title">{"Unique abbreviations"}</div>
      <div className="ov288-board">
          <div className="ov288-row"><span className="ov288-c" style={{ animationDelay: "-3.50s" }}>{"dog"}</span><span className="ov288-c" style={{ animationDelay: "-3.00s" }}>{"deer"}</span><span className="ov288-c" style={{ animationDelay: "-2.50s" }}>{"door"}</span></div>
      </div>
      <div className="ov288-caps">
        <span className="ov288-cap" style={{ animationDelay: "-0.00s" }}>{"Build abbreviation key"}</span>
        <span className="ov288-cap" style={{ animationDelay: "-2.67s" }}>{"Check for collisions"}</span>
        <span className="ov288-cap" style={{ animationDelay: "-1.33s" }}>{"Unique means no clash"}</span>
      </div>
      <div className="ov288-goal">{"Goal: Abbreviation is unique?"}</div>
    </div>
  );
}
