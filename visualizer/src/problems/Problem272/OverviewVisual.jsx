export default function OverviewVisual() {
  return (
    <div className="ov272" role="img" aria-label={"k closest BST values"}>
      <style>{`
.ov272 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov272-title { font-weight: 600; }
.ov272-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov272-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov272-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov272-lit 4.0s infinite; }
.ov272-arr { color: var(--text-dim); }
.ov272-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov272-cap { grid-area: 1 / 1; opacity: 0; animation: ov272-cap 4.0s infinite; }
.ov272-goal { color: var(--primary); font-weight: 600; }
@keyframes ov272-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov272-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov272 .ov272-c, .ov272 .ov272-cap { animation: none; } .ov272 .ov272-cap { opacity: 0; } .ov272 .ov272-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov272-title">{"k closest BST values"}</div>
      <div className="ov272-board">
          <div className="ov272-row"><span className="ov272-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span></div>
          <div className="ov272-row"><span className="ov272-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov272-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span></div>
          <div className="ov272-row"><span className="ov272-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov272-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov272-caps">
        <span className="ov272-cap" style={{ animationDelay: "-0.00s" }}>{"Find inorder neighbours"}</span>
        <span className="ov272-cap" style={{ animationDelay: "-2.67s" }}>{"Keep k closest values"}</span>
        <span className="ov272-cap" style={{ animationDelay: "-1.33s" }}>{"Walk both directions"}</span>
      </div>
      <div className="ov272-goal">{"Goal: k closest values"}</div>
    </div>
  );
}
