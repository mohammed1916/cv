export default function OverviewVisual() {
  return (
    <div className="ov303" role="img" aria-label={"Immutable range sums"}>
      <style>{`
.ov303 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov303-title { font-weight: 600; }
.ov303-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov303-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov303-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov303-lit 4.0s infinite; }
.ov303-arr { color: var(--text-dim); }
.ov303-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov303-cap { grid-area: 1 / 1; opacity: 0; animation: ov303-cap 4.0s infinite; }
.ov303-goal { color: var(--primary); font-weight: 600; }
@keyframes ov303-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov303-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov303 .ov303-c, .ov303 .ov303-cap { animation: none; } .ov303 .ov303-cap { opacity: 0; } .ov303 .ov303-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov303-title">{"Immutable range sums"}</div>
      <div className="ov303-board">
          <div className="ov303-row"><span className="ov303-c" style={{ animationDelay: "-3.50s" }}>{"-2"}</span><span className="ov303-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov303-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov303-c" style={{ animationDelay: "-2.00s" }}>{"-5"}</span><span className="ov303-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov303-c" style={{ animationDelay: "-1.00s" }}>{"-1"}</span></div>
      </div>
      <div className="ov303-caps">
        <span className="ov303-cap" style={{ animationDelay: "-0.00s" }}>{"Build running prefix sums"}</span>
        <span className="ov303-cap" style={{ animationDelay: "-2.67s" }}>{"Subtract prefix before left"}</span>
        <span className="ov303-cap" style={{ animationDelay: "-1.33s" }}>{"Answer each query in O(1)"}</span>
      </div>
      <div className="ov303-goal">{"Goal: Range sum"}</div>
    </div>
  );
}
