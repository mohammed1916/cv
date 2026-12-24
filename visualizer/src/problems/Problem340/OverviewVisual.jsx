export default function OverviewVisual() {
  return (
    <div className="ov340" role="img" aria-label={"Longest window with k letters"}>
      <style>{`
.ov340 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov340-title { font-weight: 600; }
.ov340-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov340-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov340-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov340-lit 4.0s infinite; }
.ov340-arr { color: var(--text-dim); }
.ov340-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov340-cap { grid-area: 1 / 1; opacity: 0; animation: ov340-cap 4.0s infinite; }
.ov340-goal { color: var(--primary); font-weight: 600; }
@keyframes ov340-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov340-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov340 .ov340-c, .ov340 .ov340-cap { animation: none; } .ov340 .ov340-cap { opacity: 0; } .ov340 .ov340-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov340-title">{"Longest window with k letters"}</div>
      <div className="ov340-board">
          <div className="ov340-row"><span className="ov340-c" style={{ animationDelay: "-3.50s" }}>{"e"}</span><span className="ov340-c" style={{ animationDelay: "-3.00s" }}>{"c"}</span><span className="ov340-c" style={{ animationDelay: "-2.50s" }}>{"e"}</span><span className="ov340-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span><span className="ov340-c" style={{ animationDelay: "-1.50s" }}>{"a"}</span></div>
      </div>
      <div className="ov340-caps">
        <span className="ov340-cap" style={{ animationDelay: "-0.00s" }}>{"Grow window to the right"}</span>
        <span className="ov340-cap" style={{ animationDelay: "-2.67s" }}>{"Shrink when too many letters"}</span>
        <span className="ov340-cap" style={{ animationDelay: "-1.33s" }}>{"Track longest window"}</span>
      </div>
      <div className="ov340-goal">{"Goal: Longest valid window"}</div>
    </div>
  );
}
