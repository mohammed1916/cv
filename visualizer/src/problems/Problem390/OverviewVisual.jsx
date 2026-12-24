export default function OverviewVisual() {
  return (
    <div className="ov390" role="img" aria-label={"Elimination game"}>
      <style>{`
.ov390 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov390-title { font-weight: 600; }
.ov390-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov390-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov390-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov390-lit 5.0s infinite; }
.ov390-arr { color: var(--text-dim); }
.ov390-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov390-cap { grid-area: 1 / 1; opacity: 0; animation: ov390-cap 5.0s infinite; }
.ov390-goal { color: var(--primary); font-weight: 600; }
@keyframes ov390-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov390-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov390 .ov390-c, .ov390 .ov390-cap { animation: none; } .ov390 .ov390-cap { opacity: 0; } .ov390 .ov390-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov390-title">{"Elimination game"}</div>
      <div className="ov390-board">
          <div className="ov390-row"><span className="ov390-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov390-c" style={{ animationDelay: "-4.00s" }}>{"2"}</span><span className="ov390-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov390-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov390-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov390-c" style={{ animationDelay: "-2.00s" }}>{"6"}</span><span className="ov390-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span><span className="ov390-c" style={{ animationDelay: "-1.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov390-caps">
        <span className="ov390-cap" style={{ animationDelay: "-0.00s" }}>{"Remove every other number"}</span>
        <span className="ov390-cap" style={{ animationDelay: "-3.33s" }}>{"Alternate starting side"}</span>
        <span className="ov390-cap" style={{ animationDelay: "-1.67s" }}>{"Keep last remaining"}</span>
      </div>
      <div className="ov390-goal">{"Goal: Last number left"}</div>
    </div>
  );
}
