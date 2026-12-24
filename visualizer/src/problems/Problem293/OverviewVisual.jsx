export default function OverviewVisual() {
  return (
    <div className="ov293" role="img" aria-label={"One move flip states"}>
      <style>{`
.ov293 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov293-title { font-weight: 600; }
.ov293-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov293-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov293-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov293-lit 4.0s infinite; }
.ov293-arr { color: var(--text-dim); }
.ov293-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov293-cap { grid-area: 1 / 1; opacity: 0; animation: ov293-cap 4.0s infinite; }
.ov293-goal { color: var(--primary); font-weight: 600; }
@keyframes ov293-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov293-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov293 .ov293-c, .ov293 .ov293-cap { animation: none; } .ov293 .ov293-cap { opacity: 0; } .ov293 .ov293-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov293-title">{"One move flip states"}</div>
      <div className="ov293-board">
          <div className="ov293-row"><span className="ov293-c" style={{ animationDelay: "-3.50s" }}>{"+"}</span><span className="ov293-c" style={{ animationDelay: "-3.00s" }}>{"+"}</span><span className="ov293-c" style={{ animationDelay: "-2.50s" }}>{"-"}</span><span className="ov293-c" style={{ animationDelay: "-2.00s" }}>{"+"}</span><span className="ov293-c" style={{ animationDelay: "-1.50s" }}>{"+"}</span></div>
      </div>
      <div className="ov293-caps">
        <span className="ov293-cap" style={{ animationDelay: "-0.00s" }}>{"Find adjacent plus pair"}</span>
        <span className="ov293-cap" style={{ animationDelay: "-2.67s" }}>{"Flip both to minus"}</span>
        <span className="ov293-cap" style={{ animationDelay: "-1.33s" }}>{"List each new state"}</span>
      </div>
      <div className="ov293-goal">{"Goal: All next states"}</div>
    </div>
  );
}
