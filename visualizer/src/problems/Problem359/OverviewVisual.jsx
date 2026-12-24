export default function OverviewVisual() {
  return (
    <div className="ov359" role="img" aria-label={"Rate limit a logger"}>
      <style>{`
.ov359 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov359-title { font-weight: 600; }
.ov359-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov359-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov359-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov359-lit 4.0s infinite; }
.ov359-arr { color: var(--text-dim); }
.ov359-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov359-cap { grid-area: 1 / 1; opacity: 0; animation: ov359-cap 4.0s infinite; }
.ov359-goal { color: var(--primary); font-weight: 600; }
@keyframes ov359-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov359-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov359 .ov359-c, .ov359 .ov359-cap { animation: none; } .ov359 .ov359-cap { opacity: 0; } .ov359 .ov359-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov359-title">{"Rate limit a logger"}</div>
      <div className="ov359-board">
          <div className="ov359-row"><span className="ov359-c" style={{ animationDelay: "-3.50s" }}>{"1:foo"}</span><span className="ov359-c" style={{ animationDelay: "-3.00s" }}>{"2:bar"}</span><span className="ov359-c" style={{ animationDelay: "-2.50s" }}>{"3:foo"}</span></div>
      </div>
      <div className="ov359-caps">
        <span className="ov359-cap" style={{ animationDelay: "-0.00s" }}>{"Track last print time"}</span>
        <span className="ov359-cap" style={{ animationDelay: "-2.67s" }}>{"Allow after threshold"}</span>
        <span className="ov359-cap" style={{ animationDelay: "-1.33s" }}>{"Reject early repeats"}</span>
      </div>
      <div className="ov359-goal">{"Goal: Print or hold each message"}</div>
    </div>
  );
}
