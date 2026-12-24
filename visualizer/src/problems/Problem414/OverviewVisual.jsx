export default function OverviewVisual() {
  return (
    <div className="ov414" role="img" aria-label={"Third distinct maximum"}>
      <style>{`
.ov414 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov414-title { font-weight: 600; }
.ov414-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov414-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov414-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov414-lit 4.0s infinite; }
.ov414-arr { color: var(--text-dim); }
.ov414-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov414-cap { grid-area: 1 / 1; opacity: 0; animation: ov414-cap 4.0s infinite; }
.ov414-goal { color: var(--primary); font-weight: 600; }
@keyframes ov414-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov414-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov414 .ov414-c, .ov414 .ov414-cap { animation: none; } .ov414 .ov414-cap { opacity: 0; } .ov414 .ov414-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov414-title">{"Third distinct maximum"}</div>
      <div className="ov414-board">
          <div className="ov414-row"><span className="ov414-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov414-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov414-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov414-caps">
        <span className="ov414-cap" style={{ animationDelay: "-0.00s" }}>{"Track top three distinct"}</span>
        <span className="ov414-cap" style={{ animationDelay: "-2.67s" }}>{"Skip repeated values"}</span>
        <span className="ov414-cap" style={{ animationDelay: "-1.33s" }}>{"Return third if present"}</span>
      </div>
      <div className="ov414-goal">{"Goal: Third distinct maximum"}</div>
    </div>
  );
}
