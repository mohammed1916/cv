export default function OverviewVisual() {
  return (
    <div className="ov215" role="img" aria-label={"Kth largest value"}>
      <style>{`
.ov215 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov215-title { font-weight: 600; }
.ov215-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov215-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov215-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov215-lit 4.0s infinite; }
.ov215-arr { color: var(--text-dim); }
.ov215-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov215-cap { grid-area: 1 / 1; opacity: 0; animation: ov215-cap 4.0s infinite; }
.ov215-goal { color: var(--primary); font-weight: 600; }
@keyframes ov215-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov215-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov215 .ov215-c, .ov215 .ov215-cap { animation: none; } .ov215 .ov215-cap { opacity: 0; } .ov215 .ov215-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov215-title">{"Kth largest value"}</div>
      <div className="ov215-board">
          <div className="ov215-row"><span className="ov215-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov215-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov215-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov215-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span><span className="ov215-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span><span className="ov215-c" style={{ animationDelay: "-1.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov215-caps">
        <span className="ov215-cap" style={{ animationDelay: "-0.00s" }}>{"Keep a size-k min-heap"}</span>
        <span className="ov215-cap" style={{ animationDelay: "-2.67s" }}>{"Drop smaller values"}</span>
        <span className="ov215-cap" style={{ animationDelay: "-1.33s" }}>{"Heap top is the answer"}</span>
      </div>
      <div className="ov215-goal">{"Goal: kth largest value"}</div>
    </div>
  );
}
