export default function OverviewVisual() {
  return (
    <div className="ov286" role="img" aria-label={"Walls and gates"}>
      <style>{`
.ov286 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov286-title { font-weight: 600; }
.ov286-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov286-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov286-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov286-lit 9.0s infinite; }
.ov286-arr { color: var(--text-dim); }
.ov286-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov286-cap { grid-area: 1 / 1; opacity: 0; animation: ov286-cap 9.0s infinite; }
.ov286-goal { color: var(--primary); font-weight: 600; }
@keyframes ov286-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 4.44% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.44%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov286-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov286 .ov286-c, .ov286 .ov286-cap { animation: none; } .ov286 .ov286-cap { opacity: 0; } .ov286 .ov286-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov286-title">{"Walls and gates"}</div>
      <div className="ov286-board">
          <div className="ov286-row"><span className="ov286-c" style={{ animationDelay: "-8.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-8.00s" }}>{"-1"}</span><span className="ov286-c" style={{ animationDelay: "-7.50s" }}>{"0"}</span><span className="ov286-c" style={{ animationDelay: "-7.00s" }}>{"INF"}</span></div>
          <div className="ov286-row"><span className="ov286-c" style={{ animationDelay: "-6.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-6.00s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-5.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-5.00s" }}>{"-1"}</span></div>
          <div className="ov286-row"><span className="ov286-c" style={{ animationDelay: "-4.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-4.00s" }}>{"-1"}</span><span className="ov286-c" style={{ animationDelay: "-3.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-3.00s" }}>{"-1"}</span></div>
          <div className="ov286-row"><span className="ov286-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov286-c" style={{ animationDelay: "-2.00s" }}>{"-1"}</span><span className="ov286-c" style={{ animationDelay: "-1.50s" }}>{"INF"}</span><span className="ov286-c" style={{ animationDelay: "-1.00s" }}>{"INF"}</span></div>
      </div>
      <div className="ov286-caps">
        <span className="ov286-cap" style={{ animationDelay: "-0.00s" }}>{"Start BFS from gates"}</span>
        <span className="ov286-cap" style={{ animationDelay: "-6.00s" }}>{"Expand one step each wave"}</span>
        <span className="ov286-cap" style={{ animationDelay: "-3.00s" }}>{"Fill distance to rooms"}</span>
      </div>
      <div className="ov286-goal">{"Goal: Distance to nearest gate"}</div>
    </div>
  );
}
