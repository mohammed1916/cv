export default function OverviewVisual() {
  return (
    <div className="ov296" role="img" aria-label={"Best meeting point"}>
      <style>{`
.ov296 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov296-title { font-weight: 600; }
.ov296-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov296-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov296-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov296-lit 7.0s infinite; }
.ov296-arr { color: var(--text-dim); }
.ov296-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov296-cap { grid-area: 1 / 1; opacity: 0; animation: ov296-cap 7.0s infinite; }
.ov296-goal { color: var(--primary); font-weight: 600; }
@keyframes ov296-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.71% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.71%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov296-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov296 .ov296-c, .ov296 .ov296-cap { animation: none; } .ov296 .ov296-cap { opacity: 0; } .ov296 .ov296-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov296-title">{"Best meeting point"}</div>
      <div className="ov296-board">
          <div className="ov296-row"><span className="ov296-c" style={{ animationDelay: "-6.50s" }}>{"1"}</span><span className="ov296-c" style={{ animationDelay: "-6.00s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-5.50s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span></div>
          <div className="ov296-row"><span className="ov296-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-4.00s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span></div>
          <div className="ov296-row"><span className="ov296-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov296-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov296-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov296-caps">
        <span className="ov296-cap" style={{ animationDelay: "-0.00s" }}>{"Collect row coordinates"}</span>
        <span className="ov296-cap" style={{ animationDelay: "-4.67s" }}>{"Collect column coordinates"}</span>
        <span className="ov296-cap" style={{ animationDelay: "-2.33s" }}>{"Sum distances to median"}</span>
      </div>
      <div className="ov296-goal">{"Goal: Least total walking distance"}</div>
    </div>
  );
}
