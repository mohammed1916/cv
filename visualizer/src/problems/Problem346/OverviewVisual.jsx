export default function OverviewVisual() {
  return (
    <div className="ov346" role="img" aria-label={"Moving average of stream"}>
      <style>{`
.ov346 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov346-title { font-weight: 600; }
.ov346-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov346-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov346-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov346-lit 4.0s infinite; }
.ov346-arr { color: var(--text-dim); }
.ov346-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov346-cap { grid-area: 1 / 1; opacity: 0; animation: ov346-cap 4.0s infinite; }
.ov346-goal { color: var(--primary); font-weight: 600; }
@keyframes ov346-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov346-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov346 .ov346-c, .ov346 .ov346-cap { animation: none; } .ov346 .ov346-cap { opacity: 0; } .ov346 .ov346-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov346-title">{"Moving average of stream"}</div>
      <div className="ov346-board">
          <div className="ov346-row"><span className="ov346-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov346-c" style={{ animationDelay: "-3.00s" }}>{"10"}</span><span className="ov346-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov346-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov346-caps">
        <span className="ov346-cap" style={{ animationDelay: "-0.00s" }}>{"Push new value into window"}</span>
        <span className="ov346-cap" style={{ animationDelay: "-2.67s" }}>{"Drop oldest when full"}</span>
        <span className="ov346-cap" style={{ animationDelay: "-1.33s" }}>{"Divide sum by count"}</span>
      </div>
      <div className="ov346-goal">{"Goal: Average of last k"}</div>
    </div>
  );
}
