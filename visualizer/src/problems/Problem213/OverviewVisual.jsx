export default function OverviewVisual() {
  return (
    <div className="ov213" role="img" aria-label={"House Robber II on a ring"}>
      <style>{`
.ov213 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov213-title { font-weight: 600; }
.ov213-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov213-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov213-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov213-lit 4.0s infinite; }
.ov213-arr { color: var(--text-dim); }
.ov213-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov213-cap { grid-area: 1 / 1; opacity: 0; animation: ov213-cap 4.0s infinite; }
.ov213-goal { color: var(--primary); font-weight: 600; }
@keyframes ov213-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov213-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov213 .ov213-c, .ov213 .ov213-cap { animation: none; } .ov213 .ov213-cap { opacity: 0; } .ov213 .ov213-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov213-title">{"House Robber II on a ring"}</div>
      <div className="ov213-board">
          <div className="ov213-row"><span className="ov213-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov213-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov213-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov213-c" style={{ animationDelay: "-2.00s" }}>{"9"}</span><span className="ov213-c" style={{ animationDelay: "-1.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov213-caps">
        <span className="ov213-cap" style={{ animationDelay: "-0.00s" }}>{"Skip the first house"}</span>
        <span className="ov213-cap" style={{ animationDelay: "-2.67s" }}>{"Skip the last house"}</span>
        <span className="ov213-cap" style={{ animationDelay: "-1.33s" }}>{"Keep the larger total"}</span>
      </div>
      <div className="ov213-goal">{"Goal: Best loot on a ring"}</div>
    </div>
  );
}
