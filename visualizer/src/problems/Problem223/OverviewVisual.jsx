export default function OverviewVisual() {
  return (
    <div className="ov223" role="img" aria-label={"Area of two rectangles"}>
      <style>{`
.ov223 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov223-title { font-weight: 600; }
.ov223-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov223-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov223-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov223-lit 5.0s infinite; }
.ov223-arr { color: var(--text-dim); }
.ov223-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov223-cap { grid-area: 1 / 1; opacity: 0; animation: ov223-cap 5.0s infinite; }
.ov223-goal { color: var(--primary); font-weight: 600; }
@keyframes ov223-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov223-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov223 .ov223-c, .ov223 .ov223-cap { animation: none; } .ov223 .ov223-cap { opacity: 0; } .ov223 .ov223-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov223-title">{"Area of two rectangles"}</div>
      <div className="ov223-board">
          <div className="ov223-row"><span className="ov223-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov223-c" style={{ animationDelay: "-4.00s" }}>{"0"}</span><span className="ov223-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov223-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov223-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov223-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov223-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span><span className="ov223-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov223-caps">
        <span className="ov223-cap" style={{ animationDelay: "-0.00s" }}>{"Area of each rectangle"}</span>
        <span className="ov223-cap" style={{ animationDelay: "-3.33s" }}>{"Subtract their overlap"}</span>
        <span className="ov223-cap" style={{ animationDelay: "-1.67s" }}>{"Sum minus overlap"}</span>
      </div>
      <div className="ov223-goal">{"Goal: Total covered area"}</div>
    </div>
  );
}
