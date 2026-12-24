export default function OverviewVisual() {
  return (
    <div className="ov381" role="img" aria-label={"Random set with duplicates"}>
      <style>{`
.ov381 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov381-title { font-weight: 600; }
.ov381-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov381-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov381-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov381-lit 4.0s infinite; }
.ov381-arr { color: var(--text-dim); }
.ov381-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov381-cap { grid-area: 1 / 1; opacity: 0; animation: ov381-cap 4.0s infinite; }
.ov381-goal { color: var(--primary); font-weight: 600; }
@keyframes ov381-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov381-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov381 .ov381-c, .ov381 .ov381-cap { animation: none; } .ov381 .ov381-cap { opacity: 0; } .ov381 .ov381-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov381-title">{"Random set with duplicates"}</div>
      <div className="ov381-board">
          <div className="ov381-row"><span className="ov381-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov381-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov381-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov381-caps">
        <span className="ov381-cap" style={{ animationDelay: "-0.00s" }}>{"Store indices per value"}</span>
        <span className="ov381-cap" style={{ animationDelay: "-2.67s" }}>{"Insert adds index"}</span>
        <span className="ov381-cap" style={{ animationDelay: "-1.33s" }}>{"Delete swaps with last index"}</span>
      </div>
      <div className="ov381-goal">{"Goal: Random set with duplicates"}</div>
    </div>
  );
}
