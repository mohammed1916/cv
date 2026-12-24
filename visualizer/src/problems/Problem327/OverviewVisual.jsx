export default function OverviewVisual() {
  return (
    <div className="ov327" role="img" aria-label={"Count range sum subarrays"}>
      <style>{`
.ov327 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov327-title { font-weight: 600; }
.ov327-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov327-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov327-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov327-lit 4.0s infinite; }
.ov327-arr { color: var(--text-dim); }
.ov327-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov327-cap { grid-area: 1 / 1; opacity: 0; animation: ov327-cap 4.0s infinite; }
.ov327-goal { color: var(--primary); font-weight: 600; }
@keyframes ov327-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov327-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov327 .ov327-c, .ov327 .ov327-cap { animation: none; } .ov327 .ov327-cap { opacity: 0; } .ov327 .ov327-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov327-title">{"Count range sum subarrays"}</div>
      <div className="ov327-board">
          <div className="ov327-row"><span className="ov327-c" style={{ animationDelay: "-3.50s" }}>{"-2"}</span><span className="ov327-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov327-c" style={{ animationDelay: "-2.50s" }}>{"-1"}</span></div>
      </div>
      <div className="ov327-caps">
        <span className="ov327-cap" style={{ animationDelay: "-0.00s" }}>{"Build prefix sums"}</span>
        <span className="ov327-cap" style={{ animationDelay: "-2.67s" }}>{"Count pairs in range"}</span>
        <span className="ov327-cap" style={{ animationDelay: "-1.33s" }}>{"Use merge sort counting"}</span>
      </div>
      <div className="ov327-goal">{"Goal: Subarrays with sum in range"}</div>
    </div>
  );
}
