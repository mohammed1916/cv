export default function OverviewVisual() {
  return (
    <div className="ov392" role="img" aria-label={"Subsequence check"}>
      <style>{`
.ov392 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov392-title { font-weight: 600; }
.ov392-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov392-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov392-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov392-lit 4.0s infinite; }
.ov392-arr { color: var(--text-dim); }
.ov392-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov392-cap { grid-area: 1 / 1; opacity: 0; animation: ov392-cap 4.0s infinite; }
.ov392-goal { color: var(--primary); font-weight: 600; }
@keyframes ov392-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov392-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov392 .ov392-c, .ov392 .ov392-cap { animation: none; } .ov392 .ov392-cap { opacity: 0; } .ov392 .ov392-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov392-title">{"Subsequence check"}</div>
      <div className="ov392-board">
          <div className="ov392-row"><span className="ov392-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov392-c" style={{ animationDelay: "-3.00s" }}>{"b"}</span><span className="ov392-c" style={{ animationDelay: "-2.50s" }}>{"c"}</span></div>
      </div>
      <div className="ov392-caps">
        <span className="ov392-cap" style={{ animationDelay: "-0.00s" }}>{"Walk through t once"}</span>
        <span className="ov392-cap" style={{ animationDelay: "-2.67s" }}>{"Match next letter of s"}</span>
        <span className="ov392-cap" style={{ animationDelay: "-1.33s" }}>{"All letters matched?"}</span>
      </div>
      <div className="ov392-goal">{"Goal: s is subsequence of t?"}</div>
    </div>
  );
}
