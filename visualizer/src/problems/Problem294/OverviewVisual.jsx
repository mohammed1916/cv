export default function OverviewVisual() {
  return (
    <div className="ov294" role="img" aria-label={"Flip game win check"}>
      <style>{`
.ov294 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov294-title { font-weight: 600; }
.ov294-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov294-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov294-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov294-lit 4.0s infinite; }
.ov294-arr { color: var(--text-dim); }
.ov294-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov294-cap { grid-area: 1 / 1; opacity: 0; animation: ov294-cap 4.0s infinite; }
.ov294-goal { color: var(--primary); font-weight: 600; }
@keyframes ov294-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov294-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov294 .ov294-c, .ov294 .ov294-cap { animation: none; } .ov294 .ov294-cap { opacity: 0; } .ov294 .ov294-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov294-title">{"Flip game win check"}</div>
      <div className="ov294-board">
          <div className="ov294-row"><span className="ov294-c" style={{ animationDelay: "-3.50s" }}>{"+"}</span><span className="ov294-c" style={{ animationDelay: "-3.00s" }}>{"+"}</span><span className="ov294-c" style={{ animationDelay: "-2.50s" }}>{"+"}</span><span className="ov294-c" style={{ animationDelay: "-2.00s" }}>{"+"}</span></div>
      </div>
      <div className="ov294-caps">
        <span className="ov294-cap" style={{ animationDelay: "-0.00s" }}>{"Try each flip"}</span>
        <span className="ov294-cap" style={{ animationDelay: "-2.67s" }}>{"Opponent replies"}</span>
        <span className="ov294-cap" style={{ animationDelay: "-1.33s" }}>{"Look for losing reply"}</span>
      </div>
      <div className="ov294-goal">{"Goal: First player forced win?"}</div>
    </div>
  );
}
