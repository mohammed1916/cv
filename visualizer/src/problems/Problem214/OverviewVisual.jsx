export default function OverviewVisual() {
  return (
    <div className="ov214" role="img" aria-label={"Shortest palindrome by prefix"}>
      <style>{`
.ov214 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov214-title { font-weight: 600; }
.ov214-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov214-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov214-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov214-lit 4.0s infinite; }
.ov214-arr { color: var(--text-dim); }
.ov214-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov214-cap { grid-area: 1 / 1; opacity: 0; animation: ov214-cap 4.0s infinite; }
.ov214-goal { color: var(--primary); font-weight: 600; }
@keyframes ov214-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov214-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov214 .ov214-c, .ov214 .ov214-cap { animation: none; } .ov214 .ov214-cap { opacity: 0; } .ov214 .ov214-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov214-title">{"Shortest palindrome by prefix"}</div>
      <div className="ov214-board">
          <div className="ov214-row"><span className="ov214-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov214-c" style={{ animationDelay: "-3.00s" }}>{"a"}</span><span className="ov214-c" style={{ animationDelay: "-2.50s" }}>{"c"}</span><span className="ov214-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span></div>
      </div>
      <div className="ov214-caps">
        <span className="ov214-cap" style={{ animationDelay: "-0.00s" }}>{"Find longest palindromic prefix"}</span>
        <span className="ov214-cap" style={{ animationDelay: "-2.67s" }}>{"Mirror the leftover tail"}</span>
        <span className="ov214-cap" style={{ animationDelay: "-1.33s" }}>{"Prepend reversed tail"}</span>
      </div>
      <div className="ov214-goal">{"Goal: Fewest letters to prepend"}</div>
    </div>
  );
}
