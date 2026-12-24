export default function OverviewVisual() {
  return (
    <div className="ov343" role="img" aria-label={"Integer break product"}>
      <style>{`
.ov343 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov343-title { font-weight: 600; }
.ov343-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov343-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov343-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov343-lit 4.0s infinite; }
.ov343-arr { color: var(--text-dim); }
.ov343-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov343-cap { grid-area: 1 / 1; opacity: 0; animation: ov343-cap 4.0s infinite; }
.ov343-goal { color: var(--primary); font-weight: 600; }
@keyframes ov343-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov343-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov343 .ov343-c, .ov343 .ov343-cap { animation: none; } .ov343 .ov343-cap { opacity: 0; } .ov343 .ov343-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov343-title">{"Integer break product"}</div>
      <div className="ov343-board">
          <div className="ov343-row"><span className="ov343-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov343-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov343-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov343-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov343-caps">
        <span className="ov343-cap" style={{ animationDelay: "-0.00s" }}>{"Split into threes"}</span>
        <span className="ov343-cap" style={{ animationDelay: "-2.67s" }}>{"Avoid leftover one"}</span>
        <span className="ov343-cap" style={{ animationDelay: "-1.33s" }}>{"Use twos for remainder"}</span>
      </div>
      <div className="ov343-goal">{"Goal: Maximum product"}</div>
    </div>
  );
}
