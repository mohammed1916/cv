export default function OverviewVisual() {
  return (
    <div className="ov235" role="img" aria-label={"Lowest common ancestor in BST"}>
      <style>{`
.ov235 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov235-title { font-weight: 600; }
.ov235-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov235-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov235-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov235-lit 4.5s infinite; }
.ov235-arr { color: var(--text-dim); }
.ov235-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov235-cap { grid-area: 1 / 1; opacity: 0; animation: ov235-cap 4.5s infinite; }
.ov235-goal { color: var(--primary); font-weight: 600; }
@keyframes ov235-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov235-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov235 .ov235-c, .ov235 .ov235-cap { animation: none; } .ov235 .ov235-cap { opacity: 0; } .ov235 .ov235-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov235-title">{"Lowest common ancestor in BST"}</div>
      <div className="ov235-board">
          <div className="ov235-row"><span className="ov235-c" style={{ animationDelay: "-4.00s" }}>{"6"}</span></div>
          <div className="ov235-row"><span className="ov235-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov235-c" style={{ animationDelay: "-3.00s" }}>{"8"}</span></div>
          <div className="ov235-row"><span className="ov235-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov235-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov235-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span><span className="ov235-c" style={{ animationDelay: "-1.00s" }}>{"9"}</span></div>
      </div>
      <div className="ov235-caps">
        <span className="ov235-cap" style={{ animationDelay: "-0.00s" }}>{"Start at root"}</span>
        <span className="ov235-cap" style={{ animationDelay: "-3.00s" }}>{"Go left if both smaller"}</span>
        <span className="ov235-cap" style={{ animationDelay: "-1.50s" }}>{"Stop where paths split"}</span>
      </div>
      <div className="ov235-goal">{"Goal: Lowest shared ancestor"}</div>
    </div>
  );
}
