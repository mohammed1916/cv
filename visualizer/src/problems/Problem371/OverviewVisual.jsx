export default function OverviewVisual() {
  return (
    <div className="ov371" role="img" aria-label={"Add without plus"}>
      <style>{`
.ov371 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov371-title { font-weight: 600; }
.ov371-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov371-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov371-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov371-lit 4.0s infinite; }
.ov371-arr { color: var(--text-dim); }
.ov371-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov371-cap { grid-area: 1 / 1; opacity: 0; animation: ov371-cap 4.0s infinite; }
.ov371-goal { color: var(--primary); font-weight: 600; }
@keyframes ov371-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov371-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov371 .ov371-c, .ov371 .ov371-cap { animation: none; } .ov371 .ov371-cap { opacity: 0; } .ov371 .ov371-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov371-title">{"Add without plus"}</div>
      <div className="ov371-board">
          <div className="ov371-row"><span className="ov371-c" style={{ animationDelay: "-3.50s" }}>{"101"}</span><span className="ov371-c" style={{ animationDelay: "-3.00s" }}>{"011"}</span></div>
      </div>
      <div className="ov371-caps">
        <span className="ov371-cap" style={{ animationDelay: "-0.00s" }}>{"XOR adds without carry"}</span>
        <span className="ov371-cap" style={{ animationDelay: "-2.67s" }}>{"AND shows carries"}</span>
        <span className="ov371-cap" style={{ animationDelay: "-1.33s" }}>{"Shift carries left"}</span>
      </div>
      <div className="ov371-goal">{"Goal: Sum without plus"}</div>
    </div>
  );
}
