export default function OverviewVisual() {
  return (
    <div className="ov379" role="img" aria-label={"Phone number directory"}>
      <style>{`
.ov379 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov379-title { font-weight: 600; }
.ov379-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov379-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov379-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov379-lit 4.0s infinite; }
.ov379-arr { color: var(--text-dim); }
.ov379-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov379-cap { grid-area: 1 / 1; opacity: 0; animation: ov379-cap 4.0s infinite; }
.ov379-goal { color: var(--primary); font-weight: 600; }
@keyframes ov379-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov379-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov379 .ov379-c, .ov379 .ov379-cap { animation: none; } .ov379 .ov379-cap { opacity: 0; } .ov379 .ov379-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov379-title">{"Phone number directory"}</div>
      <div className="ov379-board">
          <div className="ov379-row"><span className="ov379-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov379-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov379-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov379-caps">
        <span className="ov379-cap" style={{ animationDelay: "-0.00s" }}>{"Track free slots"}</span>
        <span className="ov379-cap" style={{ animationDelay: "-2.67s" }}>{"Check if number free"}</span>
        <span className="ov379-cap" style={{ animationDelay: "-1.33s" }}>{"Return released numbers"}</span>
      </div>
      <div className="ov379-goal">{"Goal: Available numbers"}</div>
    </div>
  );
}
