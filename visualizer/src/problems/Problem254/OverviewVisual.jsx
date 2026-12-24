export default function OverviewVisual() {
  return (
    <div className="ov254" role="img" aria-label={"Factor combinations"}>
      <style>{`
.ov254 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov254-title { font-weight: 600; }
.ov254-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov254-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov254-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov254-lit 4.0s infinite; }
.ov254-arr { color: var(--text-dim); }
.ov254-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov254-cap { grid-area: 1 / 1; opacity: 0; animation: ov254-cap 4.0s infinite; }
.ov254-goal { color: var(--primary); font-weight: 600; }
@keyframes ov254-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov254-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov254 .ov254-c, .ov254 .ov254-cap { animation: none; } .ov254 .ov254-cap { opacity: 0; } .ov254 .ov254-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov254-title">{"Factor combinations"}</div>
      <div className="ov254-board">
          <div className="ov254-row"><span className="ov254-c" style={{ animationDelay: "-3.50s" }}>{"2x2x3"}</span><span className="ov254-c" style={{ animationDelay: "-3.00s" }}>{"2x6"}</span><span className="ov254-c" style={{ animationDelay: "-2.50s" }}>{"3x4"}</span><span className="ov254-c" style={{ animationDelay: "-2.00s" }}>{"12"}</span></div>
      </div>
      <div className="ov254-caps">
        <span className="ov254-cap" style={{ animationDelay: "-0.00s" }}>{"Pick smallest factor"}</span>
        <span className="ov254-cap" style={{ animationDelay: "-2.67s" }}>{"Recurse on the rest"}</span>
        <span className="ov254-cap" style={{ animationDelay: "-1.33s" }}>{"Keep nondecreasing order"}</span>
      </div>
      <div className="ov254-goal">{"Goal: All factor groupings"}</div>
    </div>
  );
}
