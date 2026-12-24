export default function OverviewVisual() {
  return (
    <div className="ov273" role="img" aria-label={"Number to English words"}>
      <style>{`
.ov273 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov273-title { font-weight: 600; }
.ov273-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov273-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov273-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov273-lit 4.0s infinite; }
.ov273-arr { color: var(--text-dim); }
.ov273-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov273-cap { grid-area: 1 / 1; opacity: 0; animation: ov273-cap 4.0s infinite; }
.ov273-goal { color: var(--primary); font-weight: 600; }
@keyframes ov273-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov273-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov273 .ov273-c, .ov273 .ov273-cap { animation: none; } .ov273 .ov273-cap { opacity: 0; } .ov273 .ov273-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov273-title">{"Number to English words"}</div>
      <div className="ov273-board">
          <div className="ov273-row"><span className="ov273-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov273-c" style={{ animationDelay: "-3.00s" }}>{"234"}</span><span className="ov273-c" style={{ animationDelay: "-2.50s" }}>{"567"}</span></div>
      </div>
      <div className="ov273-caps">
        <span className="ov273-cap" style={{ animationDelay: "-0.00s" }}>{"Split into thousands groups"}</span>
        <span className="ov273-cap" style={{ animationDelay: "-2.67s" }}>{"Name each group"}</span>
        <span className="ov273-cap" style={{ animationDelay: "-1.33s" }}>{"Join with words"}</span>
      </div>
      <div className="ov273-goal">{"Goal: Number spelled in words"}</div>
    </div>
  );
}
