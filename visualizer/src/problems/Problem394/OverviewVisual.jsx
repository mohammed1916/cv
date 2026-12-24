export default function OverviewVisual() {
  return (
    <div className="ov394" role="img" aria-label={"Decode nested repeats"}>
      <style>{`
.ov394 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov394-title { font-weight: 600; }
.ov394-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov394-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov394-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov394-lit 4.0s infinite; }
.ov394-arr { color: var(--text-dim); }
.ov394-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov394-cap { grid-area: 1 / 1; opacity: 0; animation: ov394-cap 4.0s infinite; }
.ov394-goal { color: var(--primary); font-weight: 600; }
@keyframes ov394-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov394-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov394 .ov394-c, .ov394 .ov394-cap { animation: none; } .ov394 .ov394-cap { opacity: 0; } .ov394 .ov394-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov394-title">{"Decode nested repeats"}</div>
      <div className="ov394-board">
          <div className="ov394-row"><span className="ov394-c" style={{ animationDelay: "-3.50s" }}>{"3[a2[c]]"}</span></div>
      </div>
      <div className="ov394-caps">
        <span className="ov394-cap" style={{ animationDelay: "-0.00s" }}>{"Read count before bracket"}</span>
        <span className="ov394-cap" style={{ animationDelay: "-2.67s" }}>{"Expand inner text"}</span>
        <span className="ov394-cap" style={{ animationDelay: "-1.33s" }}>{"Repeat by count"}</span>
      </div>
      <div className="ov394-goal">{"Goal: Decoded string"}</div>
    </div>
  );
}
