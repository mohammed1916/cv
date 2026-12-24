export default function OverviewVisual() {
  return (
    <div className="ov368" role="img" aria-label={"Largest divisible subset"}>
      <style>{`
.ov368 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov368-title { font-weight: 600; }
.ov368-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov368-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov368-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov368-lit 4.0s infinite; }
.ov368-arr { color: var(--text-dim); }
.ov368-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov368-cap { grid-area: 1 / 1; opacity: 0; animation: ov368-cap 4.0s infinite; }
.ov368-goal { color: var(--primary); font-weight: 600; }
@keyframes ov368-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov368-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov368 .ov368-c, .ov368 .ov368-cap { animation: none; } .ov368 .ov368-cap { opacity: 0; } .ov368 .ov368-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov368-title">{"Largest divisible subset"}</div>
      <div className="ov368-board">
          <div className="ov368-row"><span className="ov368-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov368-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov368-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov368-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span><span className="ov368-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov368-caps">
        <span className="ov368-cap" style={{ animationDelay: "-0.00s" }}>{"Sort values"}</span>
        <span className="ov368-cap" style={{ animationDelay: "-2.67s" }}>{"Extend chains by divisibility"}</span>
        <span className="ov368-cap" style={{ animationDelay: "-1.33s" }}>{"Keep longest chain"}</span>
      </div>
      <div className="ov368-goal">{"Goal: Largest divisible subset"}</div>
    </div>
  );
}
