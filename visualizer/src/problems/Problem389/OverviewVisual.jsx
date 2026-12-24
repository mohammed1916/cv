export default function OverviewVisual() {
  return (
    <div className="ov389" role="img" aria-label={"Extra letter in shuffle"}>
      <style>{`
.ov389 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov389-title { font-weight: 600; }
.ov389-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov389-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov389-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov389-lit 4.0s infinite; }
.ov389-arr { color: var(--text-dim); }
.ov389-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov389-cap { grid-area: 1 / 1; opacity: 0; animation: ov389-cap 4.0s infinite; }
.ov389-goal { color: var(--primary); font-weight: 600; }
@keyframes ov389-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov389-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov389 .ov389-c, .ov389 .ov389-cap { animation: none; } .ov389 .ov389-cap { opacity: 0; } .ov389 .ov389-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov389-title">{"Extra letter in shuffle"}</div>
      <div className="ov389-board">
          <div className="ov389-row"><span className="ov389-c" style={{ animationDelay: "-3.50s" }}>{"abcd"}</span><span className="ov389-c" style={{ animationDelay: "-3.00s" }}>{"abcde"}</span></div>
      </div>
      <div className="ov389-caps">
        <span className="ov389-cap" style={{ animationDelay: "-0.00s" }}>{"Count letters of s"}</span>
        <span className="ov389-cap" style={{ animationDelay: "-2.67s" }}>{"Subtract letters of t"}</span>
        <span className="ov389-cap" style={{ animationDelay: "-1.33s" }}>{"Remaining letter is extra"}</span>
      </div>
      <div className="ov389-goal">{"Goal: Extra letter"}</div>
    </div>
  );
}
