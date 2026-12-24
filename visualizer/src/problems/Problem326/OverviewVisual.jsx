export default function OverviewVisual() {
  return (
    <div className="ov326" role="img" aria-label={"Power of three check"}>
      <style>{`
.ov326 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov326-title { font-weight: 600; }
.ov326-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov326-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov326-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov326-lit 4.0s infinite; }
.ov326-arr { color: var(--text-dim); }
.ov326-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov326-cap { grid-area: 1 / 1; opacity: 0; animation: ov326-cap 4.0s infinite; }
.ov326-goal { color: var(--primary); font-weight: 600; }
@keyframes ov326-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov326-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov326 .ov326-c, .ov326 .ov326-cap { animation: none; } .ov326 .ov326-cap { opacity: 0; } .ov326 .ov326-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov326-title">{"Power of three check"}</div>
      <div className="ov326-board">
          <div className="ov326-row"><span className="ov326-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov326-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov326-c" style={{ animationDelay: "-2.50s" }}>{"9"}</span><span className="ov326-c" style={{ animationDelay: "-2.00s" }}>{"27"}</span></div>
      </div>
      <div className="ov326-caps">
        <span className="ov326-cap" style={{ animationDelay: "-0.00s" }}>{"Divide by three"}</span>
        <span className="ov326-cap" style={{ animationDelay: "-2.67s" }}>{"Check remainder is zero"}</span>
        <span className="ov326-cap" style={{ animationDelay: "-1.33s" }}>{"Reach exactly one"}</span>
      </div>
      <div className="ov326-goal">{"Goal: Power of three?"}</div>
    </div>
  );
}
