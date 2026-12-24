export default function OverviewVisual() {
  return (
    <div className="ov230" role="img" aria-label={"Kth smallest in BST"}>
      <style>{`
.ov230 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov230-title { font-weight: 600; }
.ov230-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov230-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov230-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov230-lit 4.0s infinite; }
.ov230-arr { color: var(--text-dim); }
.ov230-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov230-cap { grid-area: 1 / 1; opacity: 0; animation: ov230-cap 4.0s infinite; }
.ov230-goal { color: var(--primary); font-weight: 600; }
@keyframes ov230-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov230-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov230 .ov230-c, .ov230 .ov230-cap { animation: none; } .ov230 .ov230-cap { opacity: 0; } .ov230 .ov230-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov230-title">{"Kth smallest in BST"}</div>
      <div className="ov230-board">
          <div className="ov230-row"><span className="ov230-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span></div>
          <div className="ov230-row"><span className="ov230-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov230-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span></div>
          <div className="ov230-row"><span className="ov230-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span></div>
      </div>
      <div className="ov230-caps">
        <span className="ov230-cap" style={{ animationDelay: "-0.00s" }}>{"Walk left first in order"}</span>
        <span className="ov230-cap" style={{ animationDelay: "-2.67s" }}>{"Count visited nodes"}</span>
        <span className="ov230-cap" style={{ animationDelay: "-1.33s" }}>{"Stop at the k-th"}</span>
      </div>
      <div className="ov230-goal">{"Goal: k-th smallest value"}</div>
    </div>
  );
}
