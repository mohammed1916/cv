export default function OverviewVisual() {
  return (
    <div className="ov406" role="img" aria-label={"Rebuild queue by height"}>
      <style>{`
.ov406 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov406-title { font-weight: 600; }
.ov406-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov406-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov406-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov406-lit 5.0s infinite; }
.ov406-arr { color: var(--text-dim); }
.ov406-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov406-cap { grid-area: 1 / 1; opacity: 0; animation: ov406-cap 5.0s infinite; }
.ov406-goal { color: var(--primary); font-weight: 600; }
@keyframes ov406-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov406-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov406 .ov406-c, .ov406 .ov406-cap { animation: none; } .ov406 .ov406-cap { opacity: 0; } .ov406 .ov406-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov406-title">{"Rebuild queue by height"}</div>
      <div className="ov406-board">
          <div className="ov406-row"><span className="ov406-c" style={{ animationDelay: "-4.50s" }}>{"7"}</span><span className="ov406-c" style={{ animationDelay: "-4.00s" }}>{"0"}</span></div>
          <div className="ov406-row"><span className="ov406-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov406-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span></div>
          <div className="ov406-row"><span className="ov406-c" style={{ animationDelay: "-2.50s" }}>{"7"}</span><span className="ov406-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
          <div className="ov406-row"><span className="ov406-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov406-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov406-caps">
        <span className="ov406-cap" style={{ animationDelay: "-0.00s" }}>{"Sort by height descending"}</span>
        <span className="ov406-cap" style={{ animationDelay: "-3.33s" }}>{"Insert by k index"}</span>
        <span className="ov406-cap" style={{ animationDelay: "-1.67s" }}>{"Build final queue"}</span>
      </div>
      <div className="ov406-goal">{"Goal: Reconstructed queue"}</div>
    </div>
  );
}
