export default function OverviewVisual() {
  return (
    <div className="ov278" role="img" aria-label={"First bad version"}>
      <style>{`
.ov278 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov278-title { font-weight: 600; }
.ov278-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov278-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov278-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov278-lit 4.5s infinite; }
.ov278-arr { color: var(--text-dim); }
.ov278-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov278-cap { grid-area: 1 / 1; opacity: 0; animation: ov278-cap 4.5s infinite; }
.ov278-goal { color: var(--primary); font-weight: 600; }
@keyframes ov278-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov278-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov278 .ov278-c, .ov278 .ov278-cap { animation: none; } .ov278 .ov278-cap { opacity: 0; } .ov278 .ov278-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov278-title">{"First bad version"}</div>
      <div className="ov278-board">
          <div className="ov278-row"><span className="ov278-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span><span className="ov278-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov278-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov278-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov278-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span><span className="ov278-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span><span className="ov278-c" style={{ animationDelay: "-1.00s" }}>{"7"}</span></div>
      </div>
      <div className="ov278-caps">
        <span className="ov278-cap" style={{ animationDelay: "-0.00s" }}>{"Check middle version"}</span>
        <span className="ov278-cap" style={{ animationDelay: "-3.00s" }}>{"Bad means search left"}</span>
        <span className="ov278-cap" style={{ animationDelay: "-1.50s" }}>{"Narrow to first bad"}</span>
      </div>
      <div className="ov278-goal">{"Goal: First bad version"}</div>
    </div>
  );
}
