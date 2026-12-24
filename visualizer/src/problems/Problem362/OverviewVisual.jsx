export default function OverviewVisual() {
  return (
    <div className="ov362" role="img" aria-label={"Hit counter in window"}>
      <style>{`
.ov362 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov362-title { font-weight: 600; }
.ov362-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov362-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov362-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov362-lit 4.0s infinite; }
.ov362-arr { color: var(--text-dim); }
.ov362-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov362-cap { grid-area: 1 / 1; opacity: 0; animation: ov362-cap 4.0s infinite; }
.ov362-goal { color: var(--primary); font-weight: 600; }
@keyframes ov362-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov362-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov362 .ov362-c, .ov362 .ov362-cap { animation: none; } .ov362 .ov362-cap { opacity: 0; } .ov362 .ov362-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov362-title">{"Hit counter in window"}</div>
      <div className="ov362-board">
          <div className="ov362-row"><span className="ov362-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov362-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov362-c" style={{ animationDelay: "-2.50s" }}>{"300"}</span><span className="ov362-c" style={{ animationDelay: "-2.00s" }}>{"301"}</span></div>
      </div>
      <div className="ov362-caps">
        <span className="ov362-cap" style={{ animationDelay: "-0.00s" }}>{"Store timestamps"}</span>
        <span className="ov362-cap" style={{ animationDelay: "-2.67s" }}>{"Drop hits older than window"}</span>
        <span className="ov362-cap" style={{ animationDelay: "-1.33s" }}>{"Count remaining hits"}</span>
      </div>
      <div className="ov362-goal">{"Goal: Hits in last window"}</div>
    </div>
  );
}
