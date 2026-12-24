export default function OverviewVisual() {
  return (
    <div className="ov367" role="img" aria-label={"Perfect square check"}>
      <style>{`
.ov367 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov367-title { font-weight: 600; }
.ov367-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov367-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov367-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov367-lit 4.0s infinite; }
.ov367-arr { color: var(--text-dim); }
.ov367-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov367-cap { grid-area: 1 / 1; opacity: 0; animation: ov367-cap 4.0s infinite; }
.ov367-goal { color: var(--primary); font-weight: 600; }
@keyframes ov367-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov367-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov367 .ov367-c, .ov367 .ov367-cap { animation: none; } .ov367 .ov367-cap { opacity: 0; } .ov367 .ov367-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov367-title">{"Perfect square check"}</div>
      <div className="ov367-board">
          <div className="ov367-row"><span className="ov367-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov367-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov367-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov367-c" style={{ animationDelay: "-2.00s" }}>{"7"}</span></div>
      </div>
      <div className="ov367-caps">
        <span className="ov367-cap" style={{ animationDelay: "-0.00s" }}>{"Add odd numbers"}</span>
        <span className="ov367-cap" style={{ animationDelay: "-2.67s" }}>{"Sum reaches square?"}</span>
        <span className="ov367-cap" style={{ animationDelay: "-1.33s" }}>{"Stop when sum passes num"}</span>
      </div>
      <div className="ov367-goal">{"Goal: Perfect square?"}</div>
    </div>
  );
}
