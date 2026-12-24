export default function OverviewVisual() {
  return (
    <div className="ov400" role="img" aria-label={"Nth digit of sequence"}>
      <style>{`
.ov400 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov400-title { font-weight: 600; }
.ov400-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov400-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov400-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov400-lit 6.0s infinite; }
.ov400-arr { color: var(--text-dim); }
.ov400-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov400-cap { grid-area: 1 / 1; opacity: 0; animation: ov400-cap 6.0s infinite; }
.ov400-goal { color: var(--primary); font-weight: 600; }
@keyframes ov400-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.67% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.67%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov400-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov400 .ov400-c, .ov400 .ov400-cap { animation: none; } .ov400 .ov400-cap { opacity: 0; } .ov400 .ov400-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov400-title">{"Nth digit of sequence"}</div>
      <div className="ov400-board">
          <div className="ov400-row"><span className="ov400-c" style={{ animationDelay: "-5.50s" }}>{"1"}</span><span className="ov400-c" style={{ animationDelay: "-5.00s" }}>{"2"}</span><span className="ov400-c" style={{ animationDelay: "-4.50s" }}>{"3"}</span><span className="ov400-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span><span className="ov400-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov400-c" style={{ animationDelay: "-3.00s" }}>{"6"}</span><span className="ov400-c" style={{ animationDelay: "-2.50s" }}>{"7"}</span><span className="ov400-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span><span className="ov400-c" style={{ animationDelay: "-1.50s" }}>{"9"}</span><span className="ov400-c" style={{ animationDelay: "-1.00s" }}>{"10"}</span></div>
      </div>
      <div className="ov400-caps">
        <span className="ov400-cap" style={{ animationDelay: "-0.00s" }}>{"Count digits by length"}</span>
        <span className="ov400-cap" style={{ animationDelay: "-4.00s" }}>{"Skip whole blocks"}</span>
        <span className="ov400-cap" style={{ animationDelay: "-2.00s" }}>{"Pick digit inside number"}</span>
      </div>
      <div className="ov400-goal">{"Goal: Digit at position n"}</div>
    </div>
  );
}
