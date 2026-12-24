export default function OverviewVisual() {
  return (
    <div className="ov324" role="img" aria-label={"Strict zigzag arrangement"}>
      <style>{`
.ov324 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov324-title { font-weight: 600; }
.ov324-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov324-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov324-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov324-lit 4.0s infinite; }
.ov324-arr { color: var(--text-dim); }
.ov324-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov324-cap { grid-area: 1 / 1; opacity: 0; animation: ov324-cap 4.0s infinite; }
.ov324-goal { color: var(--primary); font-weight: 600; }
@keyframes ov324-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov324-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov324 .ov324-c, .ov324 .ov324-cap { animation: none; } .ov324 .ov324-cap { opacity: 0; } .ov324 .ov324-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov324-title">{"Strict zigzag arrangement"}</div>
      <div className="ov324-board">
          <div className="ov324-row"><span className="ov324-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov324-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov324-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov324-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov324-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span><span className="ov324-c" style={{ animationDelay: "-1.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov324-caps">
        <span className="ov324-cap" style={{ animationDelay: "-0.00s" }}>{"Sort and split halves"}</span>
        <span className="ov324-cap" style={{ animationDelay: "-2.67s" }}>{"Place from the top half"}</span>
        <span className="ov324-cap" style={{ animationDelay: "-1.33s" }}>{"Interleave small and large"}</span>
      </div>
      <div className="ov324-goal">{"Goal: Strict zigzag arrangement"}</div>
    </div>
  );
}
