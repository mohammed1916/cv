export default function OverviewVisual() {
  return (
    <div className="ov370" role="img" aria-label={"Range increments"}>
      <style>{`
.ov370 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov370-title { font-weight: 600; }
.ov370-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov370-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov370-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov370-lit 4.0s infinite; }
.ov370-arr { color: var(--text-dim); }
.ov370-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov370-cap { grid-area: 1 / 1; opacity: 0; animation: ov370-cap 4.0s infinite; }
.ov370-goal { color: var(--primary); font-weight: 600; }
@keyframes ov370-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov370-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov370 .ov370-c, .ov370 .ov370-cap { animation: none; } .ov370 .ov370-cap { opacity: 0; } .ov370 .ov370-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov370-title">{"Range increments"}</div>
      <div className="ov370-board">
          <div className="ov370-row"><span className="ov370-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov370-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov370-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov370-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov370-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span></div>
      </div>
      <div className="ov370-caps">
        <span className="ov370-cap" style={{ animationDelay: "-0.00s" }}>{"Mark start with increment"}</span>
        <span className="ov370-cap" style={{ animationDelay: "-2.67s" }}>{"Mark end after range"}</span>
        <span className="ov370-cap" style={{ animationDelay: "-1.33s" }}>{"Prefix sum gives result"}</span>
      </div>
      <div className="ov370-goal">{"Goal: Array after updates"}</div>
    </div>
  );
}
