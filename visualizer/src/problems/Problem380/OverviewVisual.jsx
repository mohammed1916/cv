export default function OverviewVisual() {
  return (
    <div className="ov380" role="img" aria-label={"Random set in constant time"}>
      <style>{`
.ov380 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov380-title { font-weight: 600; }
.ov380-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov380-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov380-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov380-lit 4.0s infinite; }
.ov380-arr { color: var(--text-dim); }
.ov380-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov380-cap { grid-area: 1 / 1; opacity: 0; animation: ov380-cap 4.0s infinite; }
.ov380-goal { color: var(--primary); font-weight: 600; }
@keyframes ov380-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov380-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov380 .ov380-c, .ov380 .ov380-cap { animation: none; } .ov380 .ov380-cap { opacity: 0; } .ov380 .ov380-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov380-title">{"Random set in constant time"}</div>
      <div className="ov380-board">
          <div className="ov380-row"><span className="ov380-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov380-c" style={{ animationDelay: "-3.00s" }}>{"b"}</span><span className="ov380-c" style={{ animationDelay: "-2.50s" }}>{"c"}</span></div>
      </div>
      <div className="ov380-caps">
        <span className="ov380-cap" style={{ animationDelay: "-0.00s" }}>{"Store values in an array"}</span>
        <span className="ov380-cap" style={{ animationDelay: "-2.67s" }}>{"Map each value to index"}</span>
        <span className="ov380-cap" style={{ animationDelay: "-1.33s" }}>{"Swap last into deleted slot"}</span>
      </div>
      <div className="ov380-goal">{"Goal: Constant time random set"}</div>
    </div>
  );
}
