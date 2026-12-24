export default function OverviewVisual() {
  return (
    <div className="ov420" role="img" aria-label={"Strong password edits"}>
      <style>{`
.ov420 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov420-title { font-weight: 600; }
.ov420-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov420-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov420-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov420-lit 4.0s infinite; }
.ov420-arr { color: var(--text-dim); }
.ov420-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov420-cap { grid-area: 1 / 1; opacity: 0; animation: ov420-cap 4.0s infinite; }
.ov420-goal { color: var(--primary); font-weight: 600; }
@keyframes ov420-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov420-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov420 .ov420-c, .ov420 .ov420-cap { animation: none; } .ov420 .ov420-cap { opacity: 0; } .ov420 .ov420-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov420-title">{"Strong password edits"}</div>
      <div className="ov420-board">
          <div className="ov420-row"><span className="ov420-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov420-c" style={{ animationDelay: "-3.00s" }}>{"A"}</span><span className="ov420-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov420-c" style={{ animationDelay: "-2.00s" }}>{"a"}</span><span className="ov420-c" style={{ animationDelay: "-1.50s" }}>{"a"}</span><span className="ov420-c" style={{ animationDelay: "-1.00s" }}>{"a"}</span></div>
      </div>
      <div className="ov420-caps">
        <span className="ov420-cap" style={{ animationDelay: "-0.00s" }}>{"Check length and types"}</span>
        <span className="ov420-cap" style={{ animationDelay: "-2.67s" }}>{"Fix repeated runs"}</span>
        <span className="ov420-cap" style={{ animationDelay: "-1.33s" }}>{"Count minimum edits"}</span>
      </div>
      <div className="ov420-goal">{"Goal: Fewest edits to strong"}</div>
    </div>
  );
}
