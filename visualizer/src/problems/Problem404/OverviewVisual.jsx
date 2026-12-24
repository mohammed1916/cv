export default function OverviewVisual() {
  return (
    <div className="ov404" role="img" aria-label={"Sum of left leaves"}>
      <style>{`
.ov404 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov404-title { font-weight: 600; }
.ov404-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov404-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov404-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov404-lit 4.0s infinite; }
.ov404-arr { color: var(--text-dim); }
.ov404-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov404-cap { grid-area: 1 / 1; opacity: 0; animation: ov404-cap 4.0s infinite; }
.ov404-goal { color: var(--primary); font-weight: 600; }
@keyframes ov404-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov404-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov404 .ov404-c, .ov404 .ov404-cap { animation: none; } .ov404 .ov404-cap { opacity: 0; } .ov404 .ov404-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov404-title">{"Sum of left leaves"}</div>
      <div className="ov404-board">
          <div className="ov404-row"><span className="ov404-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span></div>
          <div className="ov404-row"><span className="ov404-c" style={{ animationDelay: "-3.00s" }}>{"9"}</span><span className="ov404-c" style={{ animationDelay: "-2.50s" }}>{"20"}</span></div>
          <div className="ov404-row"><span className="ov404-c" style={{ animationDelay: "-2.00s" }}>{"15"}</span><span className="ov404-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span></div>
      </div>
      <div className="ov404-caps">
        <span className="ov404-cap" style={{ animationDelay: "-0.00s" }}>{"Visit each node"}</span>
        <span className="ov404-cap" style={{ animationDelay: "-2.67s" }}>{"Mark left children"}</span>
        <span className="ov404-cap" style={{ animationDelay: "-1.33s" }}>{"Add leaf values"}</span>
      </div>
      <div className="ov404-goal">{"Goal: Sum of left leaves"}</div>
    </div>
  );
}
