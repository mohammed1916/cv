export default function OverviewVisual() {
  return (
    <div className="ov323" role="img" aria-label={"Count connected components"}>
      <style>{`
.ov323 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov323-title { font-weight: 600; }
.ov323-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov323-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov323-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov323-lit 4.0s infinite; }
.ov323-arr { color: var(--text-dim); }
.ov323-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov323-cap { grid-area: 1 / 1; opacity: 0; animation: ov323-cap 4.0s infinite; }
.ov323-goal { color: var(--primary); font-weight: 600; }
@keyframes ov323-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov323-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov323 .ov323-c, .ov323 .ov323-cap { animation: none; } .ov323 .ov323-cap { opacity: 0; } .ov323 .ov323-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov323-title">{"Count connected components"}</div>
      <div className="ov323-board">
          <div className="ov323-row"><span className="ov323-c" style={{ animationDelay: "-3.50s" }}>{"0-1"}</span><span className="ov323-c" style={{ animationDelay: "-3.00s" }}>{"1-2"}</span><span className="ov323-c" style={{ animationDelay: "-2.50s" }}>{"3-4"}</span></div>
      </div>
      <div className="ov323-caps">
        <span className="ov323-cap" style={{ animationDelay: "-0.00s" }}>{"Start from each node"}</span>
        <span className="ov323-cap" style={{ animationDelay: "-2.67s" }}>{"Explore connected edges"}</span>
        <span className="ov323-cap" style={{ animationDelay: "-1.33s" }}>{"Count new groups"}</span>
      </div>
      <div className="ov323-goal">{"Goal: Number of components"}</div>
    </div>
  );
}
