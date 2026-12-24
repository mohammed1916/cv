export default function OverviewVisual() {
  return (
    <div className="ov325" role="img" aria-label={"Longest subarray with sum k"}>
      <style>{`
.ov325 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov325-title { font-weight: 600; }
.ov325-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov325-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov325-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov325-lit 4.0s infinite; }
.ov325-arr { color: var(--text-dim); }
.ov325-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov325-cap { grid-area: 1 / 1; opacity: 0; animation: ov325-cap 4.0s infinite; }
.ov325-goal { color: var(--primary); font-weight: 600; }
@keyframes ov325-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov325-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov325 .ov325-c, .ov325 .ov325-cap { animation: none; } .ov325 .ov325-cap { opacity: 0; } .ov325 .ov325-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov325-title">{"Longest subarray with sum k"}</div>
      <div className="ov325-board">
          <div className="ov325-row"><span className="ov325-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov325-c" style={{ animationDelay: "-3.00s" }}>{"-1"}</span><span className="ov325-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov325-c" style={{ animationDelay: "-2.00s" }}>{"-2"}</span><span className="ov325-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov325-caps">
        <span className="ov325-cap" style={{ animationDelay: "-0.00s" }}>{"Track running prefix sums"}</span>
        <span className="ov325-cap" style={{ animationDelay: "-2.67s" }}>{"Look up sum minus k"}</span>
        <span className="ov325-cap" style={{ animationDelay: "-1.33s" }}>{"Keep longest distance"}</span>
      </div>
      <div className="ov325-goal">{"Goal: Longest subarray with sum k"}</div>
    </div>
  );
}
