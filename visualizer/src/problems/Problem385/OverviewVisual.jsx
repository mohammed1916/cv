export default function OverviewVisual() {
  return (
    <div className="ov385" role="img" aria-label={"Parse nested integers"}>
      <style>{`
.ov385 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov385-title { font-weight: 600; }
.ov385-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov385-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov385-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov385-lit 4.0s infinite; }
.ov385-arr { color: var(--text-dim); }
.ov385-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov385-cap { grid-area: 1 / 1; opacity: 0; animation: ov385-cap 4.0s infinite; }
.ov385-goal { color: var(--primary); font-weight: 600; }
@keyframes ov385-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov385-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov385 .ov385-c, .ov385 .ov385-cap { animation: none; } .ov385 .ov385-cap { opacity: 0; } .ov385 .ov385-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov385-title">{"Parse nested integers"}</div>
      <div className="ov385-board">
          <div className="ov385-row"><span className="ov385-c" style={{ animationDelay: "-3.50s" }}>{"123"}</span><span className="ov385-c" style={{ animationDelay: "-3.00s" }}>{"456"}</span><span className="ov385-c" style={{ animationDelay: "-2.50s" }}>{"789"}</span></div>
      </div>
      <div className="ov385-caps">
        <span className="ov385-cap" style={{ animationDelay: "-0.00s" }}>{"Read a nested level"}</span>
        <span className="ov385-cap" style={{ animationDelay: "-2.67s" }}>{"Create list or integer"}</span>
        <span className="ov385-cap" style={{ animationDelay: "-1.33s" }}>{"Attach child items"}</span>
      </div>
      <div className="ov385-goal">{"Goal: Parsed nested structure"}</div>
    </div>
  );
}
