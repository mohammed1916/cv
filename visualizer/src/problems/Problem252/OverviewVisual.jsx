export default function OverviewVisual() {
  return (
    <div className="ov252" role="img" aria-label={"Can attend all meetings"}>
      <style>{`
.ov252 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov252-title { font-weight: 600; }
.ov252-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov252-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov252-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov252-lit 4.0s infinite; }
.ov252-arr { color: var(--text-dim); }
.ov252-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov252-cap { grid-area: 1 / 1; opacity: 0; animation: ov252-cap 4.0s infinite; }
.ov252-goal { color: var(--primary); font-weight: 600; }
@keyframes ov252-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov252-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov252 .ov252-c, .ov252 .ov252-cap { animation: none; } .ov252 .ov252-cap { opacity: 0; } .ov252 .ov252-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov252-title">{"Can attend all meetings"}</div>
      <div className="ov252-board">
          <div className="ov252-row"><span className="ov252-c" style={{ animationDelay: "-3.50s" }}>{"0-30"}</span><span className="ov252-c" style={{ animationDelay: "-3.00s" }}>{"5-10"}</span><span className="ov252-c" style={{ animationDelay: "-2.50s" }}>{"15-20"}</span></div>
      </div>
      <div className="ov252-caps">
        <span className="ov252-cap" style={{ animationDelay: "-0.00s" }}>{"Sort by start time"}</span>
        <span className="ov252-cap" style={{ animationDelay: "-2.67s" }}>{"Check each start with previous end"}</span>
        <span className="ov252-cap" style={{ animationDelay: "-1.33s" }}>{"Any overlap blocks"}</span>
      </div>
      <div className="ov252-goal">{"Goal: Can attend all?"}</div>
    </div>
  );
}
