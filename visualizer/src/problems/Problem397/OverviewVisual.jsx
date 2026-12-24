export default function OverviewVisual() {
  return (
    <div className="ov397" role="img" aria-label={"Integer replacement steps"}>
      <style>{`
.ov397 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov397-title { font-weight: 600; }
.ov397-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov397-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov397-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov397-lit 4.0s infinite; }
.ov397-arr { color: var(--text-dim); }
.ov397-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov397-cap { grid-area: 1 / 1; opacity: 0; animation: ov397-cap 4.0s infinite; }
.ov397-goal { color: var(--primary); font-weight: 600; }
@keyframes ov397-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov397-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov397 .ov397-c, .ov397 .ov397-cap { animation: none; } .ov397 .ov397-cap { opacity: 0; } .ov397 .ov397-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov397-title">{"Integer replacement steps"}</div>
      <div className="ov397-board">
          <div className="ov397-row"><span className="ov397-c" style={{ animationDelay: "-3.50s" }}>{"8"}</span><span className="ov397-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov397-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov397-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov397-caps">
        <span className="ov397-cap" style={{ animationDelay: "-0.00s" }}>{"Halve even numbers"}</span>
        <span className="ov397-cap" style={{ animationDelay: "-2.67s" }}>{"Decide odd up or down"}</span>
        <span className="ov397-cap" style={{ animationDelay: "-1.33s" }}>{"Count steps to one"}</span>
      </div>
      <div className="ov397-goal">{"Goal: Minimum steps to one"}</div>
    </div>
  );
}
