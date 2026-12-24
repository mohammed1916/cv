export default function OverviewVisual() {
  return (
    <div className="ov408" role="img" aria-label={"Valid word abbreviation"}>
      <style>{`
.ov408 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov408-title { font-weight: 600; }
.ov408-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov408-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov408-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov408-lit 4.0s infinite; }
.ov408-arr { color: var(--text-dim); }
.ov408-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov408-cap { grid-area: 1 / 1; opacity: 0; animation: ov408-cap 4.0s infinite; }
.ov408-goal { color: var(--primary); font-weight: 600; }
@keyframes ov408-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov408-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov408 .ov408-c, .ov408 .ov408-cap { animation: none; } .ov408 .ov408-cap { opacity: 0; } .ov408 .ov408-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov408-title">{"Valid word abbreviation"}</div>
      <div className="ov408-board">
          <div className="ov408-row"><span className="ov408-c" style={{ animationDelay: "-3.50s" }}>{"substitution"}</span><span className="ov408-c" style={{ animationDelay: "-3.00s" }}>{"s10n"}</span></div>
      </div>
      <div className="ov408-caps">
        <span className="ov408-cap" style={{ animationDelay: "-0.00s" }}>{"Match letters in order"}</span>
        <span className="ov408-cap" style={{ animationDelay: "-2.67s" }}>{"Read digit runs as skips"}</span>
        <span className="ov408-cap" style={{ animationDelay: "-1.33s" }}>{"Check both end at once"}</span>
      </div>
      <div className="ov408-goal">{"Goal: Abbreviation matches word?"}</div>
    </div>
  );
}
