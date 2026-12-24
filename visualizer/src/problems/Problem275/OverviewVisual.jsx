export default function OverviewVisual() {
  return (
    <div className="ov275" role="img" aria-label={"H-index sorted"}>
      <style>{`
.ov275 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov275-title { font-weight: 600; }
.ov275-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov275-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov275-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov275-lit 4.0s infinite; }
.ov275-arr { color: var(--text-dim); }
.ov275-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov275-cap { grid-area: 1 / 1; opacity: 0; animation: ov275-cap 4.0s infinite; }
.ov275-goal { color: var(--primary); font-weight: 600; }
@keyframes ov275-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov275-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov275 .ov275-c, .ov275 .ov275-cap { animation: none; } .ov275 .ov275-cap { opacity: 0; } .ov275 .ov275-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov275-title">{"H-index sorted"}</div>
      <div className="ov275-board">
          <div className="ov275-row"><span className="ov275-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov275-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov275-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov275-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span><span className="ov275-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov275-caps">
        <span className="ov275-cap" style={{ animationDelay: "-0.00s" }}>{"Binary search a position"}</span>
        <span className="ov275-cap" style={{ animationDelay: "-2.67s" }}>{"Compare count to citations"}</span>
        <span className="ov275-cap" style={{ animationDelay: "-1.33s" }}>{"Find largest valid h"}</span>
      </div>
      <div className="ov275-goal">{"Goal: h-index in sorted list"}</div>
    </div>
  );
}
