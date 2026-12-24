export default function OverviewVisual() {
  return (
    <div className="ov344" role="img" aria-label={"Reverse characters in place"}>
      <style>{`
.ov344 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov344-title { font-weight: 600; }
.ov344-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov344-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov344-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov344-lit 4.0s infinite; }
.ov344-arr { color: var(--text-dim); }
.ov344-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov344-cap { grid-area: 1 / 1; opacity: 0; animation: ov344-cap 4.0s infinite; }
.ov344-goal { color: var(--primary); font-weight: 600; }
@keyframes ov344-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov344-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov344 .ov344-c, .ov344 .ov344-cap { animation: none; } .ov344 .ov344-cap { opacity: 0; } .ov344 .ov344-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov344-title">{"Reverse characters in place"}</div>
      <div className="ov344-board">
          <div className="ov344-row"><span className="ov344-c" style={{ animationDelay: "-3.50s" }}>{"h"}</span><span className="ov344-c" style={{ animationDelay: "-3.00s" }}>{"e"}</span><span className="ov344-c" style={{ animationDelay: "-2.50s" }}>{"l"}</span><span className="ov344-c" style={{ animationDelay: "-2.00s" }}>{"l"}</span><span className="ov344-c" style={{ animationDelay: "-1.50s" }}>{"o"}</span></div>
      </div>
      <div className="ov344-caps">
        <span className="ov344-cap" style={{ animationDelay: "-0.00s" }}>{"Swap ends inward"}</span>
        <span className="ov344-cap" style={{ animationDelay: "-2.67s" }}>{"Move both pointers"}</span>
        <span className="ov344-cap" style={{ animationDelay: "-1.33s" }}>{"Stop in the middle"}</span>
      </div>
      <div className="ov344-goal">{"Goal: Reversed array"}</div>
    </div>
  );
}
