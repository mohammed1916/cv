export default function OverviewVisual() {
  return (
    <div className="ov322" role="img" aria-label={"Fewest coins"}>
      <style>{`
.ov322 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov322-title { font-weight: 600; }
.ov322-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov322-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov322-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov322-lit 4.0s infinite; }
.ov322-arr { color: var(--text-dim); }
.ov322-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov322-cap { grid-area: 1 / 1; opacity: 0; animation: ov322-cap 4.0s infinite; }
.ov322-goal { color: var(--primary); font-weight: 600; }
@keyframes ov322-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov322-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov322 .ov322-c, .ov322 .ov322-cap { animation: none; } .ov322 .ov322-cap { opacity: 0; } .ov322 .ov322-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov322-title">{"Fewest coins"}</div>
      <div className="ov322-board">
          <div className="ov322-row"><span className="ov322-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov322-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov322-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov322-caps">
        <span className="ov322-cap" style={{ animationDelay: "-0.00s" }}>{"Fill DP for each amount"}</span>
        <span className="ov322-cap" style={{ animationDelay: "-2.67s" }}>{"Try each coin"}</span>
        <span className="ov322-cap" style={{ animationDelay: "-1.33s" }}>{"Keep the fewest"}</span>
      </div>
      <div className="ov322-goal">{"Goal: Minimum coin count"}</div>
    </div>
  );
}
