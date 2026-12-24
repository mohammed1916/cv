export default function OverviewVisual() {
  return (
    <div className="ov356" role="img" aria-label={"Mirror line of points"}>
      <style>{`
.ov356 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov356-title { font-weight: 600; }
.ov356-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov356-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov356-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov356-lit 4.0s infinite; }
.ov356-arr { color: var(--text-dim); }
.ov356-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov356-cap { grid-area: 1 / 1; opacity: 0; animation: ov356-cap 4.0s infinite; }
.ov356-goal { color: var(--primary); font-weight: 600; }
@keyframes ov356-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov356-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov356 .ov356-c, .ov356 .ov356-cap { animation: none; } .ov356 .ov356-cap { opacity: 0; } .ov356 .ov356-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov356-title">{"Mirror line of points"}</div>
      <div className="ov356-board">
          <div className="ov356-row"><span className="ov356-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov356-c" style={{ animationDelay: "-3.00s" }}>{"9"}</span><span className="ov356-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov356-caps">
        <span className="ov356-cap" style={{ animationDelay: "-0.00s" }}>{"Find candidate mirror line"}</span>
        <span className="ov356-cap" style={{ animationDelay: "-2.67s" }}>{"Check each point's mirror"}</span>
        <span className="ov356-cap" style={{ animationDelay: "-1.33s" }}>{"Matching pairs exist"}</span>
      </div>
      <div className="ov356-goal">{"Goal: Symmetric point set?"}</div>
    </div>
  );
}
