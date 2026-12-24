export default function OverviewVisual() {
  return (
    <div className="ov246" role="img" aria-label={"Looks same upside down"}>
      <style>{`
.ov246 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov246-title { font-weight: 600; }
.ov246-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov246-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov246-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov246-lit 4.0s infinite; }
.ov246-arr { color: var(--text-dim); }
.ov246-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov246-cap { grid-area: 1 / 1; opacity: 0; animation: ov246-cap 4.0s infinite; }
.ov246-goal { color: var(--primary); font-weight: 600; }
@keyframes ov246-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov246-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov246 .ov246-c, .ov246 .ov246-cap { animation: none; } .ov246 .ov246-cap { opacity: 0; } .ov246 .ov246-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov246-title">{"Looks same upside down"}</div>
      <div className="ov246-board">
          <div className="ov246-row"><span className="ov246-c" style={{ animationDelay: "-3.50s" }}>{"6"}</span><span className="ov246-c" style={{ animationDelay: "-3.00s" }}>{"9"}</span><span className="ov246-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov246-caps">
        <span className="ov246-cap" style={{ animationDelay: "-0.00s" }}>{"Each digit must mirror"}</span>
        <span className="ov246-cap" style={{ animationDelay: "-2.67s" }}>{"Pair ends inward"}</span>
        <span className="ov246-cap" style={{ animationDelay: "-1.33s" }}>{"Middle digit must self-mirror"}</span>
      </div>
      <div className="ov246-goal">{"Goal: True or false"}</div>
    </div>
  );
}
