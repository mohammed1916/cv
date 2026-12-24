export default function OverviewVisual() {
  return (
    <div className="ov279" role="img" aria-label={"Fewest perfect squares"}>
      <style>{`
.ov279 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov279-title { font-weight: 600; }
.ov279-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov279-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov279-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov279-lit 4.0s infinite; }
.ov279-arr { color: var(--text-dim); }
.ov279-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov279-cap { grid-area: 1 / 1; opacity: 0; animation: ov279-cap 4.0s infinite; }
.ov279-goal { color: var(--primary); font-weight: 600; }
@keyframes ov279-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov279-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov279 .ov279-c, .ov279 .ov279-cap { animation: none; } .ov279 .ov279-cap { opacity: 0; } .ov279 .ov279-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov279-title">{"Fewest perfect squares"}</div>
      <div className="ov279-board">
          <div className="ov279-row"><span className="ov279-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov279-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov279-c" style={{ animationDelay: "-2.50s" }}>{"9"}</span></div>
      </div>
      <div className="ov279-caps">
        <span className="ov279-cap" style={{ animationDelay: "-0.00s" }}>{"Try each square"}</span>
        <span className="ov279-cap" style={{ animationDelay: "-2.67s" }}>{"Reach n with fewest"}</span>
        <span className="ov279-cap" style={{ animationDelay: "-1.33s" }}>{"DP over totals"}</span>
      </div>
      <div className="ov279-goal">{"Goal: Fewest squares summing to n"}</div>
    </div>
  );
}
