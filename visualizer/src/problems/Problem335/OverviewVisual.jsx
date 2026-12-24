export default function OverviewVisual() {
  return (
    <div className="ov335" role="img" aria-label={"Self-crossing path"}>
      <style>{`
.ov335 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov335-title { font-weight: 600; }
.ov335-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov335-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov335-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov335-lit 4.0s infinite; }
.ov335-arr { color: var(--text-dim); }
.ov335-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov335-cap { grid-area: 1 / 1; opacity: 0; animation: ov335-cap 4.0s infinite; }
.ov335-goal { color: var(--primary); font-weight: 600; }
@keyframes ov335-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov335-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov335 .ov335-c, .ov335 .ov335-cap { animation: none; } .ov335 .ov335-cap { opacity: 0; } .ov335 .ov335-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov335-title">{"Self-crossing path"}</div>
      <div className="ov335-board">
          <div className="ov335-row"><span className="ov335-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov335-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov335-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov335-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span></div>
      </div>
      <div className="ov335-caps">
        <span className="ov335-cap" style={{ animationDelay: "-0.00s" }}>{"Track segment directions"}</span>
        <span className="ov335-cap" style={{ animationDelay: "-2.67s" }}>{"Check crossing rules"}</span>
        <span className="ov335-cap" style={{ animationDelay: "-1.33s" }}>{"Report crossing or not"}</span>
      </div>
      <div className="ov335-goal">{"Goal: Path crosses itself?"}</div>
    </div>
  );
}
