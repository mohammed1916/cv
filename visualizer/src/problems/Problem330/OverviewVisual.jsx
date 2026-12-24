export default function OverviewVisual() {
  return (
    <div className="ov330" role="img" aria-label={"Patch array to cover range"}>
      <style>{`
.ov330 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov330-title { font-weight: 600; }
.ov330-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov330-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov330-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov330-lit 4.0s infinite; }
.ov330-arr { color: var(--text-dim); }
.ov330-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov330-cap { grid-area: 1 / 1; opacity: 0; animation: ov330-cap 4.0s infinite; }
.ov330-goal { color: var(--primary); font-weight: 600; }
@keyframes ov330-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov330-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov330 .ov330-c, .ov330 .ov330-cap { animation: none; } .ov330 .ov330-cap { opacity: 0; } .ov330 .ov330-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov330-title">{"Patch array to cover range"}</div>
      <div className="ov330-board">
          <div className="ov330-row"><span className="ov330-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov330-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov330-c" style={{ animationDelay: "-2.50s" }}>{"31"}</span><span className="ov330-c" style={{ animationDelay: "-2.00s" }}>{"33"}</span></div>
      </div>
      <div className="ov330-caps">
        <span className="ov330-cap" style={{ animationDelay: "-0.00s" }}>{"Track reachable range"}</span>
        <span className="ov330-cap" style={{ animationDelay: "-2.67s" }}>{"Patch next missing value"}</span>
        <span className="ov330-cap" style={{ animationDelay: "-1.33s" }}>{"Stop when range covers n"}</span>
      </div>
      <div className="ov330-goal">{"Goal: Fewest patches"}</div>
    </div>
  );
}
