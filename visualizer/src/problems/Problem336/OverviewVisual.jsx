export default function OverviewVisual() {
  return (
    <div className="ov336" role="img" aria-label={"Palindrome pairs"}>
      <style>{`
.ov336 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov336-title { font-weight: 600; }
.ov336-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov336-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov336-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov336-lit 4.0s infinite; }
.ov336-arr { color: var(--text-dim); }
.ov336-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov336-cap { grid-area: 1 / 1; opacity: 0; animation: ov336-cap 4.0s infinite; }
.ov336-goal { color: var(--primary); font-weight: 600; }
@keyframes ov336-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov336-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov336 .ov336-c, .ov336 .ov336-cap { animation: none; } .ov336 .ov336-cap { opacity: 0; } .ov336 .ov336-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov336-title">{"Palindrome pairs"}</div>
      <div className="ov336-board">
          <div className="ov336-row"><span className="ov336-c" style={{ animationDelay: "-3.50s" }}>{"abcd"}</span><span className="ov336-c" style={{ animationDelay: "-3.00s" }}>{"dcba"}</span><span className="ov336-c" style={{ animationDelay: "-2.50s" }}>{"lls"}</span><span className="ov336-c" style={{ animationDelay: "-2.00s" }}>{"s"}</span></div>
      </div>
      <div className="ov336-caps">
        <span className="ov336-cap" style={{ animationDelay: "-0.00s" }}>{"Pick a split point"}</span>
        <span className="ov336-cap" style={{ animationDelay: "-2.67s" }}>{"Check remainder palindrome"}</span>
        <span className="ov336-cap" style={{ animationDelay: "-1.33s" }}>{"Record valid pairs"}</span>
      </div>
      <div className="ov336-goal">{"Goal: Index pairs forming palindromes"}</div>
    </div>
  );
}
