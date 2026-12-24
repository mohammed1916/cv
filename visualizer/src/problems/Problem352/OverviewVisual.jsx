export default function OverviewVisual() {
  return (
    <div className="ov352" role="img" aria-label={"Disjoint interval ranges"}>
      <style>{`
.ov352 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov352-title { font-weight: 600; }
.ov352-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov352-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov352-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov352-lit 4.0s infinite; }
.ov352-arr { color: var(--text-dim); }
.ov352-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov352-cap { grid-area: 1 / 1; opacity: 0; animation: ov352-cap 4.0s infinite; }
.ov352-goal { color: var(--primary); font-weight: 600; }
@keyframes ov352-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov352-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov352 .ov352-c, .ov352 .ov352-cap { animation: none; } .ov352 .ov352-cap { opacity: 0; } .ov352 .ov352-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov352-title">{"Disjoint interval ranges"}</div>
      <div className="ov352-board">
          <div className="ov352-row"><span className="ov352-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov352-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov352-c" style={{ animationDelay: "-2.50s" }}>{"7"}</span><span className="ov352-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov352-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov352-caps">
        <span className="ov352-cap" style={{ animationDelay: "-0.00s" }}>{"Insert value into sorted ranges"}</span>
        <span className="ov352-cap" style={{ animationDelay: "-2.67s" }}>{"Merge touching neighbours"}</span>
        <span className="ov352-cap" style={{ animationDelay: "-1.33s" }}>{"Report disjoint ranges"}</span>
      </div>
      <div className="ov352-goal">{"Goal: Sorted ranges so far"}</div>
    </div>
  );
}
