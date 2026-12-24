export default function OverviewVisual() {
  return (
    <div className="ov283" role="img" aria-label={"Move zeroes to end"}>
      <style>{`
.ov283 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov283-title { font-weight: 600; }
.ov283-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov283-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov283-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov283-lit 4.0s infinite; }
.ov283-arr { color: var(--text-dim); }
.ov283-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov283-cap { grid-area: 1 / 1; opacity: 0; animation: ov283-cap 4.0s infinite; }
.ov283-goal { color: var(--primary); font-weight: 600; }
@keyframes ov283-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov283-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov283 .ov283-c, .ov283 .ov283-cap { animation: none; } .ov283 .ov283-cap { opacity: 0; } .ov283 .ov283-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov283-title">{"Move zeroes to end"}</div>
      <div className="ov283-board">
          <div className="ov283-row"><span className="ov283-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov283-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov283-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov283-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov283-c" style={{ animationDelay: "-1.50s" }}>{"12"}</span></div>
      </div>
      <div className="ov283-caps">
        <span className="ov283-cap" style={{ animationDelay: "-0.00s" }}>{"Scan with a write pointer"}</span>
        <span className="ov283-cap" style={{ animationDelay: "-2.67s" }}>{"Copy non-zero values forward"}</span>
        <span className="ov283-cap" style={{ animationDelay: "-1.33s" }}>{"Fill rest with zeros"}</span>
      </div>
      <div className="ov283-goal">{"Goal: Zeros moved to end"}</div>
    </div>
  );
}
