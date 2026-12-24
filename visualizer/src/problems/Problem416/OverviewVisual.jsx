export default function OverviewVisual() {
  return (
    <div className="ov416" role="img" aria-label={"Equal subset partition"}>
      <style>{`
.ov416 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov416-title { font-weight: 600; }
.ov416-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov416-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov416-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov416-lit 4.0s infinite; }
.ov416-arr { color: var(--text-dim); }
.ov416-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov416-cap { grid-area: 1 / 1; opacity: 0; animation: ov416-cap 4.0s infinite; }
.ov416-goal { color: var(--primary); font-weight: 600; }
@keyframes ov416-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov416-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov416 .ov416-c, .ov416 .ov416-cap { animation: none; } .ov416 .ov416-cap { opacity: 0; } .ov416 .ov416-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov416-title">{"Equal subset partition"}</div>
      <div className="ov416-board">
          <div className="ov416-row"><span className="ov416-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov416-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov416-c" style={{ animationDelay: "-2.50s" }}>{"11"}</span><span className="ov416-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov416-caps">
        <span className="ov416-cap" style={{ animationDelay: "-0.00s" }}>{"Target is half the total"}</span>
        <span className="ov416-cap" style={{ animationDelay: "-2.67s" }}>{"Subset DP over sums"}</span>
        <span className="ov416-cap" style={{ animationDelay: "-1.33s" }}>{"Reach target?"}</span>
      </div>
      <div className="ov416-goal">{"Goal: Equal split possible?"}</div>
    </div>
  );
}
