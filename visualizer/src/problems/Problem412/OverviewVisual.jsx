export default function OverviewVisual() {
  return (
    <div className="ov412" role="img" aria-label={"FizzBuzz list"}>
      <style>{`
.ov412 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov412-title { font-weight: 600; }
.ov412-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov412-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov412-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov412-lit 4.0s infinite; }
.ov412-arr { color: var(--text-dim); }
.ov412-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov412-cap { grid-area: 1 / 1; opacity: 0; animation: ov412-cap 4.0s infinite; }
.ov412-goal { color: var(--primary); font-weight: 600; }
@keyframes ov412-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov412-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov412 .ov412-c, .ov412 .ov412-cap { animation: none; } .ov412 .ov412-cap { opacity: 0; } .ov412 .ov412-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov412-title">{"FizzBuzz list"}</div>
      <div className="ov412-board">
          <div className="ov412-row"><span className="ov412-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov412-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov412-c" style={{ animationDelay: "-2.50s" }}>{"Fizz"}</span><span className="ov412-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov412-c" style={{ animationDelay: "-1.50s" }}>{"Buzz"}</span></div>
      </div>
      <div className="ov412-caps">
        <span className="ov412-cap" style={{ animationDelay: "-0.00s" }}>{"Check multiples of 15 first"}</span>
        <span className="ov412-cap" style={{ animationDelay: "-2.67s" }}>{"Else check 3 then 5"}</span>
        <span className="ov412-cap" style={{ animationDelay: "-1.33s" }}>{"Otherwise print number"}</span>
      </div>
      <div className="ov412-goal">{"Goal: Fizz Buzz list"}</div>
    </div>
  );
}
