export default function OverviewVisual() {
  return (
    <div className="ov364" role="img" aria-label={"Inverse-depth weighted sum"}>
      <style>{`
.ov364 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov364-title { font-weight: 600; }
.ov364-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov364-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov364-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov364-lit 4.0s infinite; }
.ov364-arr { color: var(--text-dim); }
.ov364-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov364-cap { grid-area: 1 / 1; opacity: 0; animation: ov364-cap 4.0s infinite; }
.ov364-goal { color: var(--primary); font-weight: 600; }
@keyframes ov364-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov364-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov364 .ov364-c, .ov364 .ov364-cap { animation: none; } .ov364 .ov364-cap { opacity: 0; } .ov364 .ov364-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov364-title">{"Inverse-depth weighted sum"}</div>
      <div className="ov364-board">
          <div className="ov364-row"><span className="ov364-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov364-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov364-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span></div>
      </div>
      <div className="ov364-caps">
        <span className="ov364-cap" style={{ animationDelay: "-0.00s" }}>{"Find deepest level"}</span>
        <span className="ov364-cap" style={{ animationDelay: "-2.67s" }}>{"Weight from bottom up"}</span>
        <span className="ov364-cap" style={{ animationDelay: "-1.33s" }}>{"Sum weighted values"}</span>
      </div>
      <div className="ov364-goal">{"Goal: Reverse-depth weighted sum"}</div>
    </div>
  );
}
