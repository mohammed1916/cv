export default function OverviewVisual() {
  return (
    <div className="ov218" role="img" aria-label={"Skyline outline"}>
      <style>{`
.ov218 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov218-title { font-weight: 600; }
.ov218-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov218-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov218-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov218-lit 4.0s infinite; }
.ov218-arr { color: var(--text-dim); }
.ov218-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov218-cap { grid-area: 1 / 1; opacity: 0; animation: ov218-cap 4.0s infinite; }
.ov218-goal { color: var(--primary); font-weight: 600; }
@keyframes ov218-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov218-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov218 .ov218-c, .ov218 .ov218-cap { animation: none; } .ov218 .ov218-cap { opacity: 0; } .ov218 .ov218-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov218-title">{"Skyline outline"}</div>
      <div className="ov218-board">
          <div className="ov218-row"><span className="ov218-c" style={{ animationDelay: "-3.50s" }}>{"2-9-10"}</span><span className="ov218-c" style={{ animationDelay: "-3.00s" }}>{"3-7-15"}</span><span className="ov218-c" style={{ animationDelay: "-2.50s" }}>{"5-12-12"}</span></div>
      </div>
      <div className="ov218-caps">
        <span className="ov218-cap" style={{ animationDelay: "-0.00s" }}>{"Sweep edges left to right"}</span>
        <span className="ov218-cap" style={{ animationDelay: "-2.67s" }}>{"Track tallest active height"}</span>
        <span className="ov218-cap" style={{ animationDelay: "-1.33s" }}>{"Emit height changes"}</span>
      </div>
      <div className="ov218-goal">{"Goal: Key points of outline"}</div>
    </div>
  );
}
