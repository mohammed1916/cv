export default function OverviewVisual() {
  return (
    <div className="ov409" role="img" aria-label={"Longest palindrome from letters"}>
      <style>{`
.ov409 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov409-title { font-weight: 600; }
.ov409-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov409-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov409-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov409-lit 4.0s infinite; }
.ov409-arr { color: var(--text-dim); }
.ov409-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov409-cap { grid-area: 1 / 1; opacity: 0; animation: ov409-cap 4.0s infinite; }
.ov409-goal { color: var(--primary); font-weight: 600; }
@keyframes ov409-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov409-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov409 .ov409-c, .ov409 .ov409-cap { animation: none; } .ov409 .ov409-cap { opacity: 0; } .ov409 .ov409-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov409-title">{"Longest palindrome from letters"}</div>
      <div className="ov409-board">
          <div className="ov409-row"><span className="ov409-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov409-c" style={{ animationDelay: "-3.00s" }}>{"A"}</span><span className="ov409-c" style={{ animationDelay: "-2.50s" }}>{"b"}</span><span className="ov409-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span><span className="ov409-c" style={{ animationDelay: "-1.50s" }}>{"c"}</span></div>
      </div>
      <div className="ov409-caps">
        <span className="ov409-cap" style={{ animationDelay: "-0.00s" }}>{"Count each letter"}</span>
        <span className="ov409-cap" style={{ animationDelay: "-2.67s" }}>{"Use pairs fully"}</span>
        <span className="ov409-cap" style={{ animationDelay: "-1.33s" }}>{"One odd letter can be centre"}</span>
      </div>
      <div className="ov409-goal">{"Goal: Longest palindrome length"}</div>
    </div>
  );
}
