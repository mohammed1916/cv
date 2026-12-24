export default function OverviewVisual() {
  return (
    <div className="ov375" role="img" aria-label={"Guess game minimum cost"}>
      <style>{`
.ov375 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov375-title { font-weight: 600; }
.ov375-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov375-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov375-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov375-lit 4.0s infinite; }
.ov375-arr { color: var(--text-dim); }
.ov375-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov375-cap { grid-area: 1 / 1; opacity: 0; animation: ov375-cap 4.0s infinite; }
.ov375-goal { color: var(--primary); font-weight: 600; }
@keyframes ov375-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov375-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov375 .ov375-c, .ov375 .ov375-cap { animation: none; } .ov375 .ov375-cap { opacity: 0; } .ov375 .ov375-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov375-title">{"Guess game minimum cost"}</div>
      <div className="ov375-board">
          <div className="ov375-row"><span className="ov375-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov375-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov375-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov375-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov375-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov375-caps">
        <span className="ov375-cap" style={{ animationDelay: "-0.00s" }}>{"Choose a guess"}</span>
        <span className="ov375-cap" style={{ animationDelay: "-2.67s" }}>{"Pay worst-case cost"}</span>
        <span className="ov375-cap" style={{ animationDelay: "-1.33s" }}>{"Minimise over ranges"}</span>
      </div>
      <div className="ov375-goal">{"Goal: Minimum guaranteed money"}</div>
    </div>
  );
}
