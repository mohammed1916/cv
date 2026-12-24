export default function OverviewVisual() {
  return (
    <div className="ov290" role="img" aria-label={"Word pattern match"}>
      <style>{`
.ov290 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov290-title { font-weight: 600; }
.ov290-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov290-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov290-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov290-lit 4.0s infinite; }
.ov290-arr { color: var(--text-dim); }
.ov290-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov290-cap { grid-area: 1 / 1; opacity: 0; animation: ov290-cap 4.0s infinite; }
.ov290-goal { color: var(--primary); font-weight: 600; }
@keyframes ov290-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov290-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov290 .ov290-c, .ov290 .ov290-cap { animation: none; } .ov290 .ov290-cap { opacity: 0; } .ov290 .ov290-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov290-title">{"Word pattern match"}</div>
      <div className="ov290-board">
          <div className="ov290-row"><span className="ov290-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov290-c" style={{ animationDelay: "-3.00s" }}>{"b"}</span><span className="ov290-c" style={{ animationDelay: "-2.50s" }}>{"b"}</span><span className="ov290-c" style={{ animationDelay: "-2.00s" }}>{"a"}</span></div>
      </div>
      <div className="ov290-caps">
        <span className="ov290-cap" style={{ animationDelay: "-0.00s" }}>{"Map each letter to word"}</span>
        <span className="ov290-cap" style={{ animationDelay: "-2.67s" }}>{"Check mapping is one-to-one"}</span>
        <span className="ov290-cap" style={{ animationDelay: "-1.33s" }}>{"Lengths must match"}</span>
      </div>
      <div className="ov290-goal">{"Goal: Pattern matches words?"}</div>
    </div>
  );
}
