export default function OverviewVisual() {
  return (
    <div className="ov333" role="img" aria-label={"Largest BST subtree"}>
      <style>{`
.ov333 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov333-title { font-weight: 600; }
.ov333-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov333-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov333-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov333-lit 4.0s infinite; }
.ov333-arr { color: var(--text-dim); }
.ov333-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov333-cap { grid-area: 1 / 1; opacity: 0; animation: ov333-cap 4.0s infinite; }
.ov333-goal { color: var(--primary); font-weight: 600; }
@keyframes ov333-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov333-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov333 .ov333-c, .ov333 .ov333-cap { animation: none; } .ov333 .ov333-cap { opacity: 0; } .ov333 .ov333-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov333-title">{"Largest BST subtree"}</div>
      <div className="ov333-board">
          <div className="ov333-row"><span className="ov333-c" style={{ animationDelay: "-3.50s" }}>{"10"}</span></div>
          <div className="ov333-row"><span className="ov333-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov333-c" style={{ animationDelay: "-2.50s" }}>{"15"}</span></div>
          <div className="ov333-row"><span className="ov333-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov333-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span></div>
          <div className="ov333-row"><span className="ov333-c" style={{ animationDelay: "-1.00s" }}>{"7"}</span></div>
      </div>
      <div className="ov333-caps">
        <span className="ov333-cap" style={{ animationDelay: "-0.00s" }}>{"Check each subtree bounds"}</span>
        <span className="ov333-cap" style={{ animationDelay: "-2.67s" }}>{"Keep sizes of valid BSTs"}</span>
        <span className="ov333-cap" style={{ animationDelay: "-1.33s" }}>{"Return largest count"}</span>
      </div>
      <div className="ov333-goal">{"Goal: Largest valid BST size"}</div>
    </div>
  );
}
