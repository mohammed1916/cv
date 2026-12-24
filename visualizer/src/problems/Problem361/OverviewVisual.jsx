export default function OverviewVisual() {
  return (
    <div className="ov361" role="img" aria-label={"Bomb enemy count"}>
      <style>{`
.ov361 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov361-title { font-weight: 600; }
.ov361-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov361-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov361-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov361-lit 7.0s infinite; }
.ov361-arr { color: var(--text-dim); }
.ov361-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov361-cap { grid-area: 1 / 1; opacity: 0; animation: ov361-cap 7.0s infinite; }
.ov361-goal { color: var(--primary); font-weight: 600; }
@keyframes ov361-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.71% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.71%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov361-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov361 .ov361-c, .ov361 .ov361-cap { animation: none; } .ov361 .ov361-cap { opacity: 0; } .ov361 .ov361-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov361-title">{"Bomb enemy count"}</div>
      <div className="ov361-board">
          <div className="ov361-row"><span className="ov361-c" style={{ animationDelay: "-6.50s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-6.00s" }}>{"E"}</span><span className="ov361-c" style={{ animationDelay: "-5.50s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-5.00s" }}>{"W"}</span></div>
          <div className="ov361-row"><span className="ov361-c" style={{ animationDelay: "-4.50s" }}>{"E"}</span><span className="ov361-c" style={{ animationDelay: "-4.00s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-3.00s" }}>{"E"}</span></div>
          <div className="ov361-row"><span className="ov361-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-2.00s" }}>{"E"}</span><span className="ov361-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov361-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov361-caps">
        <span className="ov361-cap" style={{ animationDelay: "-0.00s" }}>{"Scan each row and column"}</span>
        <span className="ov361-cap" style={{ animationDelay: "-4.67s" }}>{"Count enemies until wall"}</span>
        <span className="ov361-cap" style={{ animationDelay: "-2.33s" }}>{"Choose best empty cell"}</span>
      </div>
      <div className="ov361-goal">{"Goal: Most enemies destroyed"}</div>
    </div>
  );
}
