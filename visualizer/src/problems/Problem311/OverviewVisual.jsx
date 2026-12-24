export default function OverviewVisual() {
  return (
    <div className="ov311" role="img" aria-label={"Sparse matrix product"}>
      <style>{`
.ov311 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov311-title { font-weight: 600; }
.ov311-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov311-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov311-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov311-lit 4.0s infinite; }
.ov311-arr { color: var(--text-dim); }
.ov311-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov311-cap { grid-area: 1 / 1; opacity: 0; animation: ov311-cap 4.0s infinite; }
.ov311-goal { color: var(--primary); font-weight: 600; }
@keyframes ov311-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov311-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov311 .ov311-c, .ov311 .ov311-cap { animation: none; } .ov311 .ov311-cap { opacity: 0; } .ov311 .ov311-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov311-title">{"Sparse matrix product"}</div>
      <div className="ov311-board">
          <div className="ov311-row"><span className="ov311-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov311-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov311-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span></div>
          <div className="ov311-row"><span className="ov311-c" style={{ animationDelay: "-2.00s" }}>{"-1"}</span><span className="ov311-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov311-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov311-caps">
        <span className="ov311-cap" style={{ animationDelay: "-0.00s" }}>{"Skip zero entries"}</span>
        <span className="ov311-cap" style={{ animationDelay: "-2.67s" }}>{"Multiply matching pairs"}</span>
        <span className="ov311-cap" style={{ animationDelay: "-1.33s" }}>{"Accumulate into output cell"}</span>
      </div>
      <div className="ov311-goal">{"Goal: Product matrix"}</div>
    </div>
  );
}
