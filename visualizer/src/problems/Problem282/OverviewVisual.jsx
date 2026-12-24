export default function OverviewVisual() {
  return (
    <div className="ov282" role="img" aria-label={"Insert operators to hit target"}>
      <style>{`
.ov282 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov282-title { font-weight: 600; }
.ov282-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov282-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov282-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov282-lit 4.0s infinite; }
.ov282-arr { color: var(--text-dim); }
.ov282-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov282-cap { grid-area: 1 / 1; opacity: 0; animation: ov282-cap 4.0s infinite; }
.ov282-goal { color: var(--primary); font-weight: 600; }
@keyframes ov282-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov282-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov282 .ov282-c, .ov282 .ov282-cap { animation: none; } .ov282 .ov282-cap { opacity: 0; } .ov282 .ov282-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov282-title">{"Insert operators to hit target"}</div>
      <div className="ov282-board">
          <div className="ov282-row"><span className="ov282-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov282-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov282-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov282-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov282-caps">
        <span className="ov282-cap" style={{ animationDelay: "-0.00s" }}>{"Try every operator choice"}</span>
        <span className="ov282-cap" style={{ animationDelay: "-2.67s" }}>{"Track value and last term"}</span>
        <span className="ov282-cap" style={{ animationDelay: "-1.33s" }}>{"Keep targets that match"}</span>
      </div>
      <div className="ov282-goal">{"Goal: Expressions hitting target"}</div>
    </div>
  );
}
