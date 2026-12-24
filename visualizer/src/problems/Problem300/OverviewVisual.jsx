export default function OverviewVisual() {
  return (
    <div className="ov300" role="img" aria-label={"Longest increasing subsequence"}>
      <style>{`
.ov300 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov300-title { font-weight: 600; }
.ov300-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov300-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov300-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov300-lit 4.5s infinite; }
.ov300-arr { color: var(--text-dim); }
.ov300-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov300-cap { grid-area: 1 / 1; opacity: 0; animation: ov300-cap 4.5s infinite; }
.ov300-goal { color: var(--primary); font-weight: 600; }
@keyframes ov300-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov300-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov300 .ov300-c, .ov300 .ov300-cap { animation: none; } .ov300 .ov300-cap { opacity: 0; } .ov300 .ov300-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov300-title">{"Longest increasing subsequence"}</div>
      <div className="ov300-board">
          <div className="ov300-row"><span className="ov300-c" style={{ animationDelay: "-4.00s" }}>{"10"}</span><span className="ov300-c" style={{ animationDelay: "-3.50s" }}>{"9"}</span><span className="ov300-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov300-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov300-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov300-c" style={{ animationDelay: "-1.50s" }}>{"7"}</span><span className="ov300-c" style={{ animationDelay: "-1.00s" }}>{"101"}</span></div>
      </div>
      <div className="ov300-caps">
        <span className="ov300-cap" style={{ animationDelay: "-0.00s" }}>{"Track best length ending here"}</span>
        <span className="ov300-cap" style={{ animationDelay: "-3.00s" }}>{"Extend smaller earlier values"}</span>
        <span className="ov300-cap" style={{ animationDelay: "-1.50s" }}>{"Take the maximum"}</span>
      </div>
      <div className="ov300-goal">{"Goal: Length of longest run"}</div>
    </div>
  );
}
