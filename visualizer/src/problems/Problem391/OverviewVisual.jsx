export default function OverviewVisual() {
  return (
    <div className="ov391" role="img" aria-label={"Perfect rectangle cover"}>
      <style>{`
.ov391 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov391-title { font-weight: 600; }
.ov391-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov391-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov391-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov391-lit 4.0s infinite; }
.ov391-arr { color: var(--text-dim); }
.ov391-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov391-cap { grid-area: 1 / 1; opacity: 0; animation: ov391-cap 4.0s infinite; }
.ov391-goal { color: var(--primary); font-weight: 600; }
@keyframes ov391-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov391-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov391 .ov391-c, .ov391 .ov391-cap { animation: none; } .ov391 .ov391-cap { opacity: 0; } .ov391 .ov391-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov391-title">{"Perfect rectangle cover"}</div>
      <div className="ov391-board">
          <div className="ov391-row"><span className="ov391-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov391-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span></div>
          <div className="ov391-row"><span className="ov391-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov391-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov391-caps">
        <span className="ov391-cap" style={{ animationDelay: "-0.00s" }}>{"Sum rectangle areas"}</span>
        <span className="ov391-cap" style={{ animationDelay: "-2.67s" }}>{"Check corners appear once"}</span>
        <span className="ov391-cap" style={{ animationDelay: "-1.33s" }}>{"Area must match bounds"}</span>
      </div>
      <div className="ov391-goal">{"Goal: Exact cover?"}</div>
    </div>
  );
}
