export default function OverviewVisual() {
  return (
    <div className="ov353" role="img" aria-label={"Snake game score"}>
      <style>{`
.ov353 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov353-title { font-weight: 600; }
.ov353-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov353-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov353-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov353-lit 7.0s infinite; }
.ov353-arr { color: var(--text-dim); }
.ov353-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov353-cap { grid-area: 1 / 1; opacity: 0; animation: ov353-cap 7.0s infinite; }
.ov353-goal { color: var(--primary); font-weight: 600; }
@keyframes ov353-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.71% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.71%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov353-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov353 .ov353-c, .ov353 .ov353-cap { animation: none; } .ov353 .ov353-cap { opacity: 0; } .ov353 .ov353-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov353-title">{"Snake game score"}</div>
      <div className="ov353-board">
          <div className="ov353-row"><span className="ov353-c" style={{ animationDelay: "-6.50s" }}>{"S"}</span><span className="ov353-c" style={{ animationDelay: "-6.00s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-5.50s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-5.00s" }}>{"F"}</span></div>
          <div className="ov353-row"><span className="ov353-c" style={{ animationDelay: "-4.50s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-4.00s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-3.50s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-3.00s" }}>{"."}</span></div>
          <div className="ov353-row"><span className="ov353-c" style={{ animationDelay: "-2.50s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-2.00s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-1.50s" }}>{"."}</span><span className="ov353-c" style={{ animationDelay: "-1.00s" }}>{"."}</span></div>
      </div>
      <div className="ov353-caps">
        <span className="ov353-cap" style={{ animationDelay: "-0.00s" }}>{"Move head one cell"}</span>
        <span className="ov353-cap" style={{ animationDelay: "-4.67s" }}>{"Grow when food is eaten"}</span>
        <span className="ov353-cap" style={{ animationDelay: "-2.33s" }}>{"Stop on wall or body"}</span>
      </div>
      <div className="ov353-goal">{"Goal: Score after each move"}</div>
    </div>
  );
}
