export default function OverviewVisual() {
  return (
    <div className="ov232" role="img" aria-label={"Queue from two stacks"}>
      <style>{`
.ov232 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov232-title { font-weight: 600; }
.ov232-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov232-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov232-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov232-lit 4.0s infinite; }
.ov232-arr { color: var(--text-dim); }
.ov232-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov232-cap { grid-area: 1 / 1; opacity: 0; animation: ov232-cap 4.0s infinite; }
.ov232-goal { color: var(--primary); font-weight: 600; }
@keyframes ov232-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov232-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov232 .ov232-c, .ov232 .ov232-cap { animation: none; } .ov232 .ov232-cap { opacity: 0; } .ov232 .ov232-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov232-title">{"Queue from two stacks"}</div>
      <div className="ov232-board">
          <div className="ov232-row"><span className="ov232-c" style={{ animationDelay: "-3.50s" }}>{"push 1"}</span><span className="ov232-c" style={{ animationDelay: "-3.00s" }}>{"push 2"}</span><span className="ov232-c" style={{ animationDelay: "-2.50s" }}>{"peek"}</span></div>
      </div>
      <div className="ov232-caps">
        <span className="ov232-cap" style={{ animationDelay: "-0.00s" }}>{"Push onto input stack"}</span>
        <span className="ov232-cap" style={{ animationDelay: "-2.67s" }}>{"Move all to output stack"}</span>
        <span className="ov232-cap" style={{ animationDelay: "-1.33s" }}>{"Pop from output"}</span>
      </div>
      <div className="ov232-goal">{"Goal: FIFO from two stacks"}</div>
    </div>
  );
}
