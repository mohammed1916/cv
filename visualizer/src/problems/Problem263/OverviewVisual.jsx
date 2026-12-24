export default function OverviewVisual() {
  return (
    <div className="ov263" role="img" aria-label={"Ugly number check"}>
      <style>{`
.ov263 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov263-title { font-weight: 600; }
.ov263-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov263-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov263-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov263-lit 4.0s infinite; }
.ov263-arr { color: var(--text-dim); }
.ov263-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov263-cap { grid-area: 1 / 1; opacity: 0; animation: ov263-cap 4.0s infinite; }
.ov263-goal { color: var(--primary); font-weight: 600; }
@keyframes ov263-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov263-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov263 .ov263-c, .ov263 .ov263-cap { animation: none; } .ov263 .ov263-cap { opacity: 0; } .ov263 .ov263-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov263-title">{"Ugly number check"}</div>
      <div className="ov263-board">
          <div className="ov263-row"><span className="ov263-c" style={{ animationDelay: "-3.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov263-caps">
        <span className="ov263-cap" style={{ animationDelay: "-0.00s" }}>{"Divide out 2, 3 and 5"}</span>
        <span className="ov263-cap" style={{ animationDelay: "-2.67s" }}>{"Repeat while divisible"}</span>
        <span className="ov263-cap" style={{ animationDelay: "-1.33s" }}>{"Leftover must be one"}</span>
      </div>
      <div className="ov263-goal">{"Goal: Only factors 2, 3, 5?"}</div>
    </div>
  );
}
