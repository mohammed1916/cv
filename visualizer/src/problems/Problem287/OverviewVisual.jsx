export default function OverviewVisual() {
  return (
    <div className="ov287" role="img" aria-label={"Find the duplicate number"}>
      <style>{`
.ov287 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov287-title { font-weight: 600; }
.ov287-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov287-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov287-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov287-lit 4.0s infinite; }
.ov287-arr { color: var(--text-dim); }
.ov287-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov287-cap { grid-area: 1 / 1; opacity: 0; animation: ov287-cap 4.0s infinite; }
.ov287-goal { color: var(--primary); font-weight: 600; }
@keyframes ov287-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov287-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov287 .ov287-c, .ov287 .ov287-cap { animation: none; } .ov287 .ov287-cap { opacity: 0; } .ov287 .ov287-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov287-title">{"Find the duplicate number"}</div>
      <div className="ov287-board">
          <div className="ov287-row"><span className="ov287-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov287-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span><span className="ov287-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov287-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov287-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov287-caps">
        <span className="ov287-cap" style={{ animationDelay: "-0.00s" }}>{"Treat values as pointers"}</span>
        <span className="ov287-cap" style={{ animationDelay: "-2.67s" }}>{"Find cycle entry"}</span>
        <span className="ov287-cap" style={{ animationDelay: "-1.33s" }}>{"Entry is the duplicate"}</span>
      </div>
      <div className="ov287-goal">{"Goal: Repeated value"}</div>
    </div>
  );
}
