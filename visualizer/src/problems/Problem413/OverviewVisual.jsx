export default function OverviewVisual() {
  return (
    <div className="ov413" role="img" aria-label={"Arithmetic slices count"}>
      <style>{`
.ov413 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov413-title { font-weight: 600; }
.ov413-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov413-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov413-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov413-lit 4.0s infinite; }
.ov413-arr { color: var(--text-dim); }
.ov413-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov413-cap { grid-area: 1 / 1; opacity: 0; animation: ov413-cap 4.0s infinite; }
.ov413-goal { color: var(--primary); font-weight: 600; }
@keyframes ov413-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov413-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov413 .ov413-c, .ov413 .ov413-cap { animation: none; } .ov413 .ov413-cap { opacity: 0; } .ov413 .ov413-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov413-title">{"Arithmetic slices count"}</div>
      <div className="ov413-board">
          <div className="ov413-row"><span className="ov413-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov413-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov413-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov413-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov413-caps">
        <span className="ov413-cap" style={{ animationDelay: "-0.00s" }}>{"Find equal step runs"}</span>
        <span className="ov413-cap" style={{ animationDelay: "-2.67s" }}>{"Count windows of length 3"}</span>
        <span className="ov413-cap" style={{ animationDelay: "-1.33s" }}>{"Add longer runs"}</span>
      </div>
      <div className="ov413-goal">{"Goal: Number of arithmetic slices"}</div>
    </div>
  );
}
