export default function OverviewVisual() {
  return (
    <div className="ov319" role="img" aria-label={"Bulb switcher rounds"}>
      <style>{`
.ov319 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov319-title { font-weight: 600; }
.ov319-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov319-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov319-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov319-lit 4.0s infinite; }
.ov319-arr { color: var(--text-dim); }
.ov319-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov319-cap { grid-area: 1 / 1; opacity: 0; animation: ov319-cap 4.0s infinite; }
.ov319-goal { color: var(--primary); font-weight: 600; }
@keyframes ov319-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov319-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov319 .ov319-c, .ov319 .ov319-cap { animation: none; } .ov319 .ov319-cap { opacity: 0; } .ov319 .ov319-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov319-title">{"Bulb switcher rounds"}</div>
      <div className="ov319-board">
          <div className="ov319-row"><span className="ov319-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov319-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov319-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov319-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov319-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov319-caps">
        <span className="ov319-cap" style={{ animationDelay: "-0.00s" }}>{"Round r toggles multiples of r"}</span>
        <span className="ov319-cap" style={{ animationDelay: "-2.67s" }}>{"Bulb ends on if odd divisors"}</span>
        <span className="ov319-cap" style={{ animationDelay: "-1.33s" }}>{"Perfect squares stay on"}</span>
      </div>
      <div className="ov319-goal">{"Goal: Bulbs on after n rounds"}</div>
    </div>
  );
}
