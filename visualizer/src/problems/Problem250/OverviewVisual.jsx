export default function OverviewVisual() {
  return (
    <div className="ov250" role="img" aria-label={"Count uniform subtrees"}>
      <style>{`
.ov250 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov250-title { font-weight: 600; }
.ov250-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov250-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov250-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov250-lit 4.0s infinite; }
.ov250-arr { color: var(--text-dim); }
.ov250-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov250-cap { grid-area: 1 / 1; opacity: 0; animation: ov250-cap 4.0s infinite; }
.ov250-goal { color: var(--primary); font-weight: 600; }
@keyframes ov250-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov250-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov250 .ov250-c, .ov250 .ov250-cap { animation: none; } .ov250 .ov250-cap { opacity: 0; } .ov250 .ov250-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov250-title">{"Count uniform subtrees"}</div>
      <div className="ov250-board">
          <div className="ov250-row"><span className="ov250-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span></div>
          <div className="ov250-row"><span className="ov250-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov250-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span></div>
          <div className="ov250-row"><span className="ov250-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span><span className="ov250-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
          <div className="ov250-row"><span className="ov250-c" style={{ animationDelay: "-1.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov250-caps">
        <span className="ov250-cap" style={{ animationDelay: "-0.00s" }}>{"Check each subtree"}</span>
        <span className="ov250-cap" style={{ animationDelay: "-2.67s" }}>{"Children must match value"}</span>
        <span className="ov250-cap" style={{ animationDelay: "-1.33s" }}>{"Count uniform ones"}</span>
      </div>
      <div className="ov250-goal">{"Goal: Subtrees with one value"}</div>
    </div>
  );
}
