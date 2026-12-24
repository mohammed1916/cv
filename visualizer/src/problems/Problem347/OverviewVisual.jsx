export default function OverviewVisual() {
  return (
    <div className="ov347" role="img" aria-label={"Top k frequent values"}>
      <style>{`
.ov347 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov347-title { font-weight: 600; }
.ov347-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov347-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov347-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov347-lit 4.0s infinite; }
.ov347-arr { color: var(--text-dim); }
.ov347-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov347-cap { grid-area: 1 / 1; opacity: 0; animation: ov347-cap 4.0s infinite; }
.ov347-goal { color: var(--primary); font-weight: 600; }
@keyframes ov347-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov347-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov347 .ov347-c, .ov347 .ov347-cap { animation: none; } .ov347 .ov347-cap { opacity: 0; } .ov347 .ov347-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov347-title">{"Top k frequent values"}</div>
      <div className="ov347-board">
          <div className="ov347-row"><span className="ov347-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov347-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov347-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov347-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov347-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov347-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov347-caps">
        <span className="ov347-cap" style={{ animationDelay: "-0.00s" }}>{"Count each value"}</span>
        <span className="ov347-cap" style={{ animationDelay: "-2.67s" }}>{"Bucket by frequency"}</span>
        <span className="ov347-cap" style={{ animationDelay: "-1.33s" }}>{"Take top k buckets"}</span>
      </div>
      <div className="ov347-goal">{"Goal: k most frequent values"}</div>
    </div>
  );
}
