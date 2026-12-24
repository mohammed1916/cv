export default function OverviewVisual() {
  return (
    <div className="ov258" role="img" aria-label={"Repeated digit sum"}>
      <style>{`
.ov258 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov258-title { font-weight: 600; }
.ov258-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov258-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov258-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov258-lit 4.0s infinite; }
.ov258-arr { color: var(--text-dim); }
.ov258-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov258-cap { grid-area: 1 / 1; opacity: 0; animation: ov258-cap 4.0s infinite; }
.ov258-goal { color: var(--primary); font-weight: 600; }
@keyframes ov258-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov258-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov258 .ov258-c, .ov258 .ov258-cap { animation: none; } .ov258 .ov258-cap { opacity: 0; } .ov258 .ov258-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov258-title">{"Repeated digit sum"}</div>
      <div className="ov258-board">
          <div className="ov258-row"><span className="ov258-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov258-c" style={{ animationDelay: "-3.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov258-caps">
        <span className="ov258-cap" style={{ animationDelay: "-0.00s" }}>{"Sum the digits"}</span>
        <span className="ov258-cap" style={{ animationDelay: "-2.67s" }}>{"Repeat on the sum"}</span>
        <span className="ov258-cap" style={{ animationDelay: "-1.33s" }}>{"Stop at one digit"}</span>
      </div>
      <div className="ov258-goal">{"Goal: Single digit result"}</div>
    </div>
  );
}
