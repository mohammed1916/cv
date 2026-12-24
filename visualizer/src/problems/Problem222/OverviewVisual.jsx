export default function OverviewVisual() {
  return (
    <div className="ov222" role="img" aria-label={"Count nodes in complete tree"}>
      <style>{`
.ov222 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov222-title { font-weight: 600; }
.ov222-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov222-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov222-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov222-lit 4.0s infinite; }
.ov222-arr { color: var(--text-dim); }
.ov222-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov222-cap { grid-area: 1 / 1; opacity: 0; animation: ov222-cap 4.0s infinite; }
.ov222-goal { color: var(--primary); font-weight: 600; }
@keyframes ov222-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov222-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov222 .ov222-c, .ov222 .ov222-cap { animation: none; } .ov222 .ov222-cap { opacity: 0; } .ov222 .ov222-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov222-title">{"Count nodes in complete tree"}</div>
      <div className="ov222-board">
          <div className="ov222-row"><span className="ov222-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov222-row"><span className="ov222-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov222-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov222-row"><span className="ov222-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov222-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov222-c" style={{ animationDelay: "-1.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov222-caps">
        <span className="ov222-cap" style={{ animationDelay: "-0.00s" }}>{"Compare left and right heights"}</span>
        <span className="ov222-cap" style={{ animationDelay: "-2.67s" }}>{"Full subtree gives 2^h - 1"}</span>
        <span className="ov222-cap" style={{ animationDelay: "-1.33s" }}>{"Recurse into the other side"}</span>
      </div>
      <div className="ov222-goal">{"Goal: Node count in log squared"}</div>
    </div>
  );
}
