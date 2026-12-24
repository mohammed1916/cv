export default function OverviewVisual() {
  return (
    <div className="ov281" role="img" aria-label={"Alternate two iterators"}>
      <style>{`
.ov281 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov281-title { font-weight: 600; }
.ov281-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov281-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov281-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov281-lit 4.0s infinite; }
.ov281-arr { color: var(--text-dim); }
.ov281-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov281-cap { grid-area: 1 / 1; opacity: 0; animation: ov281-cap 4.0s infinite; }
.ov281-goal { color: var(--primary); font-weight: 600; }
@keyframes ov281-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov281-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov281 .ov281-c, .ov281 .ov281-cap { animation: none; } .ov281 .ov281-cap { opacity: 0; } .ov281 .ov281-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov281-title">{"Alternate two iterators"}</div>
      <div className="ov281-board">
          <div className="ov281-row"><span className="ov281-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov281-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span></div>
          <div className="ov281-row"><span className="ov281-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov281-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov281-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov281-c" style={{ animationDelay: "-1.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov281-caps">
        <span className="ov281-cap" style={{ animationDelay: "-0.00s" }}>{"Take from first vector"}</span>
        <span className="ov281-cap" style={{ animationDelay: "-2.67s" }}>{"Take from second next"}</span>
        <span className="ov281-cap" style={{ animationDelay: "-1.33s" }}>{"Skip exhausted vector"}</span>
      </div>
      <div className="ov281-goal">{"Goal: Values alternate across lists"}</div>
    </div>
  );
}
