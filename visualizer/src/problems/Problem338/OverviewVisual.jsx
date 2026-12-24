export default function OverviewVisual() {
  return (
    <div className="ov338" role="img" aria-label={"Count bits up to n"}>
      <style>{`
.ov338 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov338-title { font-weight: 600; }
.ov338-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov338-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov338-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov338-lit 4.0s infinite; }
.ov338-arr { color: var(--text-dim); }
.ov338-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov338-cap { grid-area: 1 / 1; opacity: 0; animation: ov338-cap 4.0s infinite; }
.ov338-goal { color: var(--primary); font-weight: 600; }
@keyframes ov338-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov338-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov338 .ov338-c, .ov338 .ov338-cap { animation: none; } .ov338 .ov338-cap { opacity: 0; } .ov338 .ov338-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov338-title">{"Count bits up to n"}</div>
      <div className="ov338-board">
          <div className="ov338-row"><span className="ov338-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov338-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov338-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov338-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov338-c" style={{ animationDelay: "-1.50s" }}>{"4"}</span><span className="ov338-c" style={{ animationDelay: "-1.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov338-caps">
        <span className="ov338-cap" style={{ animationDelay: "-0.00s" }}>{"Count bits per number"}</span>
        <span className="ov338-cap" style={{ animationDelay: "-2.67s" }}>{"Reuse earlier answer"}</span>
        <span className="ov338-cap" style={{ animationDelay: "-1.33s" }}>{"Shift bits right"}</span>
      </div>
      <div className="ov338-goal">{"Goal: Ones count for 0..n"}</div>
    </div>
  );
}
