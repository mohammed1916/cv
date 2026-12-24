export default function OverviewVisual() {
  return (
    <div className="ov318" role="img" aria-label={"Max product of word lengths"}>
      <style>{`
.ov318 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov318-title { font-weight: 600; }
.ov318-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov318-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov318-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov318-lit 4.0s infinite; }
.ov318-arr { color: var(--text-dim); }
.ov318-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov318-cap { grid-area: 1 / 1; opacity: 0; animation: ov318-cap 4.0s infinite; }
.ov318-goal { color: var(--primary); font-weight: 600; }
@keyframes ov318-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov318-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov318 .ov318-c, .ov318 .ov318-cap { animation: none; } .ov318 .ov318-cap { opacity: 0; } .ov318 .ov318-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov318-title">{"Max product of word lengths"}</div>
      <div className="ov318-board">
          <div className="ov318-row"><span className="ov318-c" style={{ animationDelay: "-3.50s" }}>{"abc"}</span><span className="ov318-c" style={{ animationDelay: "-3.00s" }}>{"bcd"}</span><span className="ov318-c" style={{ animationDelay: "-2.50s" }}>{"xyz"}</span></div>
      </div>
      <div className="ov318-caps">
        <span className="ov318-cap" style={{ animationDelay: "-0.00s" }}>{"Mark letter set as bits"}</span>
        <span className="ov318-cap" style={{ animationDelay: "-2.67s" }}>{"Keep pairs with no shared bit"}</span>
        <span className="ov318-cap" style={{ animationDelay: "-1.33s" }}>{"Maximise product of lengths"}</span>
      </div>
      <div className="ov318-goal">{"Goal: Largest product"}</div>
    </div>
  );
}
