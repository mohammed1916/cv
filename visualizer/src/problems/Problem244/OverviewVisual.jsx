export default function OverviewVisual() {
  return (
    <div className="ov244" role="img" aria-label={"Word distance queries"}>
      <style>{`
.ov244 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov244-title { font-weight: 600; }
.ov244-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov244-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov244-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov244-lit 4.0s infinite; }
.ov244-arr { color: var(--text-dim); }
.ov244-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov244-cap { grid-area: 1 / 1; opacity: 0; animation: ov244-cap 4.0s infinite; }
.ov244-goal { color: var(--primary); font-weight: 600; }
@keyframes ov244-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov244-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov244 .ov244-c, .ov244 .ov244-cap { animation: none; } .ov244 .ov244-cap { opacity: 0; } .ov244 .ov244-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov244-title">{"Word distance queries"}</div>
      <div className="ov244-board">
          <div className="ov244-row"><span className="ov244-c" style={{ animationDelay: "-3.50s" }}>{"a@0"}</span><span className="ov244-c" style={{ animationDelay: "-3.00s" }}>{"b@1"}</span><span className="ov244-c" style={{ animationDelay: "-2.50s" }}>{"c@2"}</span><span className="ov244-c" style={{ animationDelay: "-2.00s" }}>{"a@3"}</span><span className="ov244-c" style={{ animationDelay: "-1.50s" }}>{"d@4"}</span><span className="ov244-c" style={{ animationDelay: "-1.00s" }}>{"b@5"}</span></div>
      </div>
      <div className="ov244-caps">
        <span className="ov244-cap" style={{ animationDelay: "-0.00s" }}>{"Build index of positions"}</span>
        <span className="ov244-cap" style={{ animationDelay: "-2.67s" }}>{"Merge two sorted position lists"}</span>
        <span className="ov244-cap" style={{ animationDelay: "-1.33s" }}>{"Keep the closest pair"}</span>
      </div>
      <div className="ov244-goal">{"Goal: Fast repeated queries"}</div>
    </div>
  );
}
