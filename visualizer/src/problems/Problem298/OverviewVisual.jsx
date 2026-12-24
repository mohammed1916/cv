export default function OverviewVisual() {
  return (
    <div className="ov298" role="img" aria-label={"Longest rising path in tree"}>
      <style>{`
.ov298 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov298-title { font-weight: 600; }
.ov298-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov298-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov298-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov298-lit 4.0s infinite; }
.ov298-arr { color: var(--text-dim); }
.ov298-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov298-cap { grid-area: 1 / 1; opacity: 0; animation: ov298-cap 4.0s infinite; }
.ov298-goal { color: var(--primary); font-weight: 600; }
@keyframes ov298-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov298-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov298 .ov298-c, .ov298 .ov298-cap { animation: none; } .ov298 .ov298-cap { opacity: 0; } .ov298 .ov298-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov298-title">{"Longest rising path in tree"}</div>
      <div className="ov298-board">
          <div className="ov298-row"><span className="ov298-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov298-row"><span className="ov298-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov298-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov298-row"><span className="ov298-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov298-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov298-caps">
        <span className="ov298-cap" style={{ animationDelay: "-0.00s" }}>{"Walk parent to child"}</span>
        <span className="ov298-cap" style={{ animationDelay: "-2.67s" }}>{"Extend if value rises by one"}</span>
        <span className="ov298-cap" style={{ animationDelay: "-1.33s" }}>{"Keep the longest path"}</span>
      </div>
      <div className="ov298-goal">{"Goal: Longest rising path"}</div>
    </div>
  );
}
