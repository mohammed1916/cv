export default function OverviewVisual() {
  return (
    <div className="ov382" role="img" aria-label={"Random node of a list"}>
      <style>{`
.ov382 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov382-title { font-weight: 600; }
.ov382-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov382-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov382-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov382-lit 4.0s infinite; }
.ov382-arr { color: var(--text-dim); }
.ov382-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov382-cap { grid-area: 1 / 1; opacity: 0; animation: ov382-cap 4.0s infinite; }
.ov382-goal { color: var(--primary); font-weight: 600; }
@keyframes ov382-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov382-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov382 .ov382-c, .ov382 .ov382-cap { animation: none; } .ov382 .ov382-cap { opacity: 0; } .ov382 .ov382-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov382-title">{"Random node of a list"}</div>
      <div className="ov382-board">
          <div className="ov382-row"><span className="ov382-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov382-arr">{"→"}</span><span className="ov382-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov382-arr">{"→"}</span><span className="ov382-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov382-arr">{"→"}</span><span className="ov382-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov382-arr">{"→"}</span><span className="ov382-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov382-caps">
        <span className="ov382-cap" style={{ animationDelay: "-0.00s" }}>{"Walk list once"}</span>
        <span className="ov382-cap" style={{ animationDelay: "-2.67s" }}>{"Replace pick with probability"}</span>
        <span className="ov382-cap" style={{ animationDelay: "-1.33s" }}>{"Keep final choice"}</span>
      </div>
      <div className="ov382-goal">{"Goal: Uniform random node"}</div>
    </div>
  );
}
