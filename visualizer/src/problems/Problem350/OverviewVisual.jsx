export default function OverviewVisual() {
  return (
    <div className="ov350" role="img" aria-label={"Shared values with counts"}>
      <style>{`
.ov350 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov350-title { font-weight: 600; }
.ov350-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov350-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov350-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov350-lit 4.0s infinite; }
.ov350-arr { color: var(--text-dim); }
.ov350-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov350-cap { grid-area: 1 / 1; opacity: 0; animation: ov350-cap 4.0s infinite; }
.ov350-goal { color: var(--primary); font-weight: 600; }
@keyframes ov350-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov350-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov350 .ov350-c, .ov350 .ov350-cap { animation: none; } .ov350 .ov350-cap { opacity: 0; } .ov350 .ov350-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov350-title">{"Shared values with counts"}</div>
      <div className="ov350-board">
          <div className="ov350-row"><span className="ov350-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov350-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov350-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov350-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
          <div className="ov350-row"><span className="ov350-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov350-c" style={{ animationDelay: "-1.00s" }}>{"2"}</span></div>
      </div>
      <div className="ov350-caps">
        <span className="ov350-cap" style={{ animationDelay: "-0.00s" }}>{"Count values in first list"}</span>
        <span className="ov350-cap" style={{ animationDelay: "-2.67s" }}>{"Match from second list"}</span>
        <span className="ov350-cap" style={{ animationDelay: "-1.33s" }}>{"Keep each shared copy"}</span>
      </div>
      <div className="ov350-goal">{"Goal: Shared values with counts"}</div>
    </div>
  );
}
