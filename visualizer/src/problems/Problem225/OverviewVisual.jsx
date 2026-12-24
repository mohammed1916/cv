export default function OverviewVisual() {
  return (
    <div className="ov225" role="img" aria-label={"Stack from two queues"}>
      <style>{`
.ov225 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov225-title { font-weight: 600; }
.ov225-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov225-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov225-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov225-lit 4.0s infinite; }
.ov225-arr { color: var(--text-dim); }
.ov225-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov225-cap { grid-area: 1 / 1; opacity: 0; animation: ov225-cap 4.0s infinite; }
.ov225-goal { color: var(--primary); font-weight: 600; }
@keyframes ov225-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov225-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov225 .ov225-c, .ov225 .ov225-cap { animation: none; } .ov225 .ov225-cap { opacity: 0; } .ov225 .ov225-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov225-title">{"Stack from two queues"}</div>
      <div className="ov225-board">
          <div className="ov225-row"><span className="ov225-c" style={{ animationDelay: "-3.50s" }}>{"push 1"}</span><span className="ov225-c" style={{ animationDelay: "-3.00s" }}>{"push 2"}</span><span className="ov225-c" style={{ animationDelay: "-2.50s" }}>{"top"}</span><span className="ov225-c" style={{ animationDelay: "-2.00s" }}>{"pop"}</span></div>
      </div>
      <div className="ov225-caps">
        <span className="ov225-cap" style={{ animationDelay: "-0.00s" }}>{"Enqueue new value"}</span>
        <span className="ov225-cap" style={{ animationDelay: "-2.67s" }}>{"Rotate others behind it"}</span>
        <span className="ov225-cap" style={{ animationDelay: "-1.33s" }}>{"Front is the top"}</span>
      </div>
      <div className="ov225-goal">{"Goal: Last-in, first-out behaviour"}</div>
    </div>
  );
}
