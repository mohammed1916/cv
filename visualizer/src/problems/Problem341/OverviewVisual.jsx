export default function OverviewVisual() {
  return (
    <div className="ov341" role="img" aria-label={"Flatten nested list iterator"}>
      <style>{`
.ov341 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov341-title { font-weight: 600; }
.ov341-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov341-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov341-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov341-lit 4.0s infinite; }
.ov341-arr { color: var(--text-dim); }
.ov341-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov341-cap { grid-area: 1 / 1; opacity: 0; animation: ov341-cap 4.0s infinite; }
.ov341-goal { color: var(--primary); font-weight: 600; }
@keyframes ov341-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov341-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov341 .ov341-c, .ov341 .ov341-cap { animation: none; } .ov341 .ov341-cap { opacity: 0; } .ov341 .ov341-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov341-title">{"Flatten nested list iterator"}</div>
      <div className="ov341-board">
          <div className="ov341-row"><span className="ov341-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov341-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span></div>
          <div className="ov341-row"><span className="ov341-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span></div>
          <div className="ov341-row"><span className="ov341-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov341-c" style={{ animationDelay: "-1.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov341-caps">
        <span className="ov341-cap" style={{ animationDelay: "-0.00s" }}>{"Expand nested lists lazily"}</span>
        <span className="ov341-cap" style={{ animationDelay: "-2.67s" }}>{"Serve next integer"}</span>
        <span className="ov341-cap" style={{ animationDelay: "-1.33s" }}>{"Check if any remain"}</span>
      </div>
      <div className="ov341-goal">{"Goal: Flat integer order"}</div>
    </div>
  );
}
