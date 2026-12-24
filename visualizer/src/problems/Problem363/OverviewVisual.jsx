export default function OverviewVisual() {
  return (
    <div className="ov363" role="img" aria-label={"Max rectangle sum at most K"}>
      <style>{`
.ov363 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov363-title { font-weight: 600; }
.ov363-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov363-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov363-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov363-lit 4.0s infinite; }
.ov363-arr { color: var(--text-dim); }
.ov363-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov363-cap { grid-area: 1 / 1; opacity: 0; animation: ov363-cap 4.0s infinite; }
.ov363-goal { color: var(--primary); font-weight: 600; }
@keyframes ov363-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov363-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov363 .ov363-c, .ov363 .ov363-cap { animation: none; } .ov363 .ov363-cap { opacity: 0; } .ov363 .ov363-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov363-title">{"Max rectangle sum at most K"}</div>
      <div className="ov363-board">
          <div className="ov363-row"><span className="ov363-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov363-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov363-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
          <div className="ov363-row"><span className="ov363-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov363-c" style={{ animationDelay: "-1.50s" }}>{"-2"}</span><span className="ov363-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov363-caps">
        <span className="ov363-cap" style={{ animationDelay: "-0.00s" }}>{"Fix top and bottom rows"}</span>
        <span className="ov363-cap" style={{ animationDelay: "-2.67s" }}>{"Collapse columns into a line"}</span>
        <span className="ov363-cap" style={{ animationDelay: "-1.33s" }}>{"Best subarray sum not above K"}</span>
      </div>
      <div className="ov363-goal">{"Goal: Largest sum at most K"}</div>
    </div>
  );
}
