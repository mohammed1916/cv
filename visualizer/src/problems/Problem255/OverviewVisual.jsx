export default function OverviewVisual() {
  return (
    <div className="ov255" role="img" aria-label={"Verify preorder of a BST"}>
      <style>{`
.ov255 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov255-title { font-weight: 600; }
.ov255-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov255-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov255-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov255-lit 4.0s infinite; }
.ov255-arr { color: var(--text-dim); }
.ov255-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov255-cap { grid-area: 1 / 1; opacity: 0; animation: ov255-cap 4.0s infinite; }
.ov255-goal { color: var(--primary); font-weight: 600; }
@keyframes ov255-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov255-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov255 .ov255-c, .ov255 .ov255-cap { animation: none; } .ov255 .ov255-cap { opacity: 0; } .ov255 .ov255-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov255-title">{"Verify preorder of a BST"}</div>
      <div className="ov255-board">
          <div className="ov255-row"><span className="ov255-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov255-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov255-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov255-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov255-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov255-caps">
        <span className="ov255-cap" style={{ animationDelay: "-0.00s" }}>{"Walk the preorder list"}</span>
        <span className="ov255-cap" style={{ animationDelay: "-2.67s" }}>{"Keep a lower bound"}</span>
        <span className="ov255-cap" style={{ animationDelay: "-1.33s" }}>{"Pop smaller ancestors"}</span>
      </div>
      <div className="ov255-goal">{"Goal: Valid BST preorder?"}</div>
    </div>
  );
}
