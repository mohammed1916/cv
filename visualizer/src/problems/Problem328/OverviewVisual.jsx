export default function OverviewVisual() {
  return (
    <div className="ov328" role="img" aria-label={"Regroup odd then even"}>
      <style>{`
.ov328 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov328-title { font-weight: 600; }
.ov328-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov328-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov328-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov328-lit 4.0s infinite; }
.ov328-arr { color: var(--text-dim); }
.ov328-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov328-cap { grid-area: 1 / 1; opacity: 0; animation: ov328-cap 4.0s infinite; }
.ov328-goal { color: var(--primary); font-weight: 600; }
@keyframes ov328-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov328-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov328 .ov328-c, .ov328 .ov328-cap { animation: none; } .ov328 .ov328-cap { opacity: 0; } .ov328 .ov328-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov328-title">{"Regroup odd then even"}</div>
      <div className="ov328-board">
          <div className="ov328-row"><span className="ov328-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov328-arr">{"→"}</span><span className="ov328-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov328-arr">{"→"}</span><span className="ov328-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov328-arr">{"→"}</span><span className="ov328-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov328-arr">{"→"}</span><span className="ov328-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov328-caps">
        <span className="ov328-cap" style={{ animationDelay: "-0.00s" }}>{"Split odd and even positions"}</span>
        <span className="ov328-cap" style={{ animationDelay: "-2.67s" }}>{"Link odd chain then even"}</span>
        <span className="ov328-cap" style={{ animationDelay: "-1.33s" }}>{"Keep order inside each"}</span>
      </div>
      <div className="ov328-goal">{"Goal: Regrouped list"}</div>
    </div>
  );
}
