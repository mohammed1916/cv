export default function OverviewVisual() {
  return (
    <div className="ov265" role="img" aria-label={"Paint houses with k colours"}>
      <style>{`
.ov265 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov265-title { font-weight: 600; }
.ov265-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov265-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov265-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov265-lit 4.0s infinite; }
.ov265-arr { color: var(--text-dim); }
.ov265-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov265-cap { grid-area: 1 / 1; opacity: 0; animation: ov265-cap 4.0s infinite; }
.ov265-goal { color: var(--primary); font-weight: 600; }
@keyframes ov265-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov265-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov265 .ov265-c, .ov265 .ov265-cap { animation: none; } .ov265 .ov265-cap { opacity: 0; } .ov265 .ov265-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov265-title">{"Paint houses with k colours"}</div>
      <div className="ov265-board">
          <div className="ov265-row"><span className="ov265-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov265-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov265-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov265-row"><span className="ov265-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov265-c" style={{ animationDelay: "-1.50s" }}>{"9"}</span><span className="ov265-c" style={{ animationDelay: "-1.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov265-caps">
        <span className="ov265-cap" style={{ animationDelay: "-0.00s" }}>{"Find best and second colour"}</span>
        <span className="ov265-cap" style={{ animationDelay: "-2.67s" }}>{"Use best unless same colour"}</span>
        <span className="ov265-cap" style={{ animationDelay: "-1.33s" }}>{"Add cheapest allowed"}</span>
      </div>
      <div className="ov265-goal">{"Goal: Minimum cost with k colours"}</div>
    </div>
  );
}
