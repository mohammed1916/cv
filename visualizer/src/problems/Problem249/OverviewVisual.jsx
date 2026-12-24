export default function OverviewVisual() {
  return (
    <div className="ov249" role="img" aria-label={"Group shifted strings"}>
      <style>{`
.ov249 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov249-title { font-weight: 600; }
.ov249-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov249-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov249-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov249-lit 4.0s infinite; }
.ov249-arr { color: var(--text-dim); }
.ov249-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov249-cap { grid-area: 1 / 1; opacity: 0; animation: ov249-cap 4.0s infinite; }
.ov249-goal { color: var(--primary); font-weight: 600; }
@keyframes ov249-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov249-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov249 .ov249-c, .ov249 .ov249-cap { animation: none; } .ov249 .ov249-cap { opacity: 0; } .ov249 .ov249-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov249-title">{"Group shifted strings"}</div>
      <div className="ov249-board">
          <div className="ov249-row"><span className="ov249-c" style={{ animationDelay: "-3.50s" }}>{"abc"}</span><span className="ov249-c" style={{ animationDelay: "-3.00s" }}>{"bcd"}</span></div>
          <div className="ov249-row"><span className="ov249-c" style={{ animationDelay: "-2.50s" }}>{"xyz"}</span><span className="ov249-c" style={{ animationDelay: "-2.00s" }}>{"yza"}</span></div>
          <div className="ov249-row"><span className="ov249-c" style={{ animationDelay: "-1.50s" }}>{"ab"}</span><span className="ov249-c" style={{ animationDelay: "-1.00s" }}>{"bc"}</span></div>
      </div>
      <div className="ov249-caps">
        <span className="ov249-cap" style={{ animationDelay: "-0.00s" }}>{"Compute shift key"}</span>
        <span className="ov249-cap" style={{ animationDelay: "-2.67s" }}>{"Group equal keys"}</span>
        <span className="ov249-cap" style={{ animationDelay: "-1.33s" }}>{"Output each group"}</span>
      </div>
      <div className="ov249-goal">{"Goal: Words grouped by shift"}</div>
    </div>
  );
}
