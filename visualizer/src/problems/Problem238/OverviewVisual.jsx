export default function OverviewVisual() {
  return (
    <div className="ov238" role="img" aria-label={"Product except self"}>
      <style>{`
.ov238 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov238-title { font-weight: 600; }
.ov238-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov238-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov238-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov238-lit 4.0s infinite; }
.ov238-arr { color: var(--text-dim); }
.ov238-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov238-cap { grid-area: 1 / 1; opacity: 0; animation: ov238-cap 4.0s infinite; }
.ov238-goal { color: var(--primary); font-weight: 600; }
@keyframes ov238-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov238-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov238 .ov238-c, .ov238 .ov238-cap { animation: none; } .ov238 .ov238-cap { opacity: 0; } .ov238 .ov238-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov238-title">{"Product except self"}</div>
      <div className="ov238-board">
          <div className="ov238-row"><span className="ov238-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov238-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov238-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov238-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov238-caps">
        <span className="ov238-cap" style={{ animationDelay: "-0.00s" }}>{"Prefix products left to right"}</span>
        <span className="ov238-cap" style={{ animationDelay: "-2.67s" }}>{"Suffix products right to left"}</span>
        <span className="ov238-cap" style={{ animationDelay: "-1.33s" }}>{"Multiply to get each answer"}</span>
      </div>
      <div className="ov238-goal">{"Goal: Product of all others"}</div>
    </div>
  );
}
