export default function OverviewVisual() {
  return (
    <div className="ov239" role="img" aria-label={"Sliding window maximum"}>
      <style>{`
.ov239 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov239-title { font-weight: 600; }
.ov239-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov239-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov239-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov239-lit 4.0s infinite; }
.ov239-arr { color: var(--text-dim); }
.ov239-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov239-cap { grid-area: 1 / 1; opacity: 0; animation: ov239-cap 4.0s infinite; }
.ov239-goal { color: var(--primary); font-weight: 600; }
@keyframes ov239-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov239-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov239 .ov239-c, .ov239 .ov239-cap { animation: none; } .ov239 .ov239-cap { opacity: 0; } .ov239 .ov239-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov239-title">{"Sliding window maximum"}</div>
      <div className="ov239-board">
          <div className="ov239-row"><span className="ov239-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov239-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov239-c" style={{ animationDelay: "-2.50s" }}>{"-1"}</span><span className="ov239-c" style={{ animationDelay: "-2.00s" }}>{"-3"}</span><span className="ov239-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov239-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov239-caps">
        <span className="ov239-cap" style={{ animationDelay: "-0.00s" }}>{"Slide window of size k"}</span>
        <span className="ov239-cap" style={{ animationDelay: "-2.67s" }}>{"Drop smaller values from deque"}</span>
        <span className="ov239-cap" style={{ animationDelay: "-1.33s" }}>{"Front holds window max"}</span>
      </div>
      <div className="ov239-goal">{"Goal: Max of each window"}</div>
    </div>
  );
}
