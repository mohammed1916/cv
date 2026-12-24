export default function OverviewVisual() {
  return (
    <div className="ov291" role="img" aria-label={"Pattern fits text"}>
      <style>{`
.ov291 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov291-title { font-weight: 600; }
.ov291-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov291-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov291-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov291-lit 4.0s infinite; }
.ov291-arr { color: var(--text-dim); }
.ov291-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov291-cap { grid-area: 1 / 1; opacity: 0; animation: ov291-cap 4.0s infinite; }
.ov291-goal { color: var(--primary); font-weight: 600; }
@keyframes ov291-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov291-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov291 .ov291-c, .ov291 .ov291-cap { animation: none; } .ov291 .ov291-cap { opacity: 0; } .ov291 .ov291-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov291-title">{"Pattern fits text"}</div>
      <div className="ov291-board">
          <div className="ov291-row"><span className="ov291-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov291-c" style={{ animationDelay: "-3.00s" }}>{"b"}</span><span className="ov291-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span></div>
      </div>
      <div className="ov291-caps">
        <span className="ov291-cap" style={{ animationDelay: "-0.00s" }}>{"Try splitting the text"}</span>
        <span className="ov291-cap" style={{ animationDelay: "-2.67s" }}>{"Map letters to pieces"}</span>
        <span className="ov291-cap" style={{ animationDelay: "-1.33s" }}>{"Backtrack on conflicts"}</span>
      </div>
      <div className="ov291-goal">{"Goal: Pattern fits text?"}</div>
    </div>
  );
}
