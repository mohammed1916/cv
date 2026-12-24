export default function OverviewVisual() {
  return (
    <div className="ov373" role="img" aria-label={"K smallest pair sums"}>
      <style>{`
.ov373 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov373-title { font-weight: 600; }
.ov373-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov373-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov373-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov373-lit 4.0s infinite; }
.ov373-arr { color: var(--text-dim); }
.ov373-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov373-cap { grid-area: 1 / 1; opacity: 0; animation: ov373-cap 4.0s infinite; }
.ov373-goal { color: var(--primary); font-weight: 600; }
@keyframes ov373-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov373-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov373 .ov373-c, .ov373 .ov373-cap { animation: none; } .ov373 .ov373-cap { opacity: 0; } .ov373 .ov373-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov373-title">{"K smallest pair sums"}</div>
      <div className="ov373-board">
          <div className="ov373-row"><span className="ov373-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov373-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span><span className="ov373-c" style={{ animationDelay: "-2.50s" }}>{"11"}</span></div>
          <div className="ov373-row"><span className="ov373-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov373-c" style={{ animationDelay: "-1.50s" }}>{"4"}</span><span className="ov373-c" style={{ animationDelay: "-1.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov373-caps">
        <span className="ov373-cap" style={{ animationDelay: "-0.00s" }}>{"Start with smallest pairs"}</span>
        <span className="ov373-cap" style={{ animationDelay: "-2.67s" }}>{"Advance one index"}</span>
        <span className="ov373-cap" style={{ animationDelay: "-1.33s" }}>{"Keep k smallest sums"}</span>
      </div>
      <div className="ov373-goal">{"Goal: k smallest pair sums"}</div>
    </div>
  );
}
