export default function OverviewVisual() {
  return (
    <div className="ov260" role="img" aria-label={"Two singles among pairs"}>
      <style>{`
.ov260 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov260-title { font-weight: 600; }
.ov260-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov260-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov260-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov260-lit 4.0s infinite; }
.ov260-arr { color: var(--text-dim); }
.ov260-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov260-cap { grid-area: 1 / 1; opacity: 0; animation: ov260-cap 4.0s infinite; }
.ov260-goal { color: var(--primary); font-weight: 600; }
@keyframes ov260-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov260-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov260 .ov260-c, .ov260 .ov260-cap { animation: none; } .ov260 .ov260-cap { opacity: 0; } .ov260 .ov260-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov260-title">{"Two singles among pairs"}</div>
      <div className="ov260-board">
          <div className="ov260-row"><span className="ov260-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov260-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov260-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov260-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov260-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov260-c" style={{ animationDelay: "-1.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov260-caps">
        <span className="ov260-cap" style={{ animationDelay: "-0.00s" }}>{"XOR all values"}</span>
        <span className="ov260-cap" style={{ animationDelay: "-2.67s" }}>{"Split by a set bit"}</span>
        <span className="ov260-cap" style={{ animationDelay: "-1.33s" }}>{"XOR each group"}</span>
      </div>
      <div className="ov260-goal">{"Goal: The two singles"}</div>
    </div>
  );
}
