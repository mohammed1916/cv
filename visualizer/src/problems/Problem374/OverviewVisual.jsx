export default function OverviewVisual() {
  return (
    <div className="ov374" role="img" aria-label={"Guess the picked number"}>
      <style>{`
.ov374 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov374-title { font-weight: 600; }
.ov374-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov374-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov374-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov374-lit 5.0s infinite; }
.ov374-arr { color: var(--text-dim); }
.ov374-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov374-cap { grid-area: 1 / 1; opacity: 0; animation: ov374-cap 5.0s infinite; }
.ov374-goal { color: var(--primary); font-weight: 600; }
@keyframes ov374-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov374-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov374 .ov374-c, .ov374 .ov374-cap { animation: none; } .ov374 .ov374-cap { opacity: 0; } .ov374 .ov374-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov374-title">{"Guess the picked number"}</div>
      <div className="ov374-board">
          <div className="ov374-row"><span className="ov374-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov374-c" style={{ animationDelay: "-4.00s" }}>{"2"}</span><span className="ov374-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov374-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov374-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov374-c" style={{ animationDelay: "-2.00s" }}>{"6"}</span><span className="ov374-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span><span className="ov374-c" style={{ animationDelay: "-1.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov374-caps">
        <span className="ov374-cap" style={{ animationDelay: "-0.00s" }}>{"Guess the middle"}</span>
        <span className="ov374-cap" style={{ animationDelay: "-3.33s" }}>{"Too high searches left"}</span>
        <span className="ov374-cap" style={{ animationDelay: "-1.67s" }}>{"Too low searches right"}</span>
      </div>
      <div className="ov374-goal">{"Goal: Hidden number"}</div>
    </div>
  );
}
