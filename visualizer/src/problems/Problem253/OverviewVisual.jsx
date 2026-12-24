export default function OverviewVisual() {
  return (
    <div className="ov253" role="img" aria-label={"Meeting rooms needed"}>
      <style>{`
.ov253 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov253-title { font-weight: 600; }
.ov253-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov253-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov253-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov253-lit 4.0s infinite; }
.ov253-arr { color: var(--text-dim); }
.ov253-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov253-cap { grid-area: 1 / 1; opacity: 0; animation: ov253-cap 4.0s infinite; }
.ov253-goal { color: var(--primary); font-weight: 600; }
@keyframes ov253-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov253-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov253 .ov253-c, .ov253 .ov253-cap { animation: none; } .ov253 .ov253-cap { opacity: 0; } .ov253 .ov253-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov253-title">{"Meeting rooms needed"}</div>
      <div className="ov253-board">
          <div className="ov253-row"><span className="ov253-c" style={{ animationDelay: "-3.50s" }}>{"0-30"}</span><span className="ov253-c" style={{ animationDelay: "-3.00s" }}>{"5-10"}</span><span className="ov253-c" style={{ animationDelay: "-2.50s" }}>{"15-20"}</span></div>
      </div>
      <div className="ov253-caps">
        <span className="ov253-cap" style={{ animationDelay: "-0.00s" }}>{"Sort by start time"}</span>
        <span className="ov253-cap" style={{ animationDelay: "-2.67s" }}>{"Track rooms in use"}</span>
        <span className="ov253-cap" style={{ animationDelay: "-1.33s" }}>{"Peak count is answer"}</span>
      </div>
      <div className="ov253-goal">{"Goal: Minimum rooms needed"}</div>
    </div>
  );
}
