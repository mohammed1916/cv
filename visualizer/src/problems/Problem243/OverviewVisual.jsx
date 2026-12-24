export default function OverviewVisual() {
  return (
    <div className="ov243" role="img" aria-label={"Shortest word distance"}>
      <style>{`
.ov243 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov243-title { font-weight: 600; }
.ov243-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov243-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov243-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov243-lit 4.0s infinite; }
.ov243-arr { color: var(--text-dim); }
.ov243-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov243-cap { grid-area: 1 / 1; opacity: 0; animation: ov243-cap 4.0s infinite; }
.ov243-goal { color: var(--primary); font-weight: 600; }
@keyframes ov243-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov243-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov243 .ov243-c, .ov243 .ov243-cap { animation: none; } .ov243 .ov243-cap { opacity: 0; } .ov243 .ov243-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov243-title">{"Shortest word distance"}</div>
      <div className="ov243-board">
          <div className="ov243-row"><span className="ov243-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov243-c" style={{ animationDelay: "-3.00s" }}>{"b"}</span><span className="ov243-c" style={{ animationDelay: "-2.50s" }}>{"c"}</span><span className="ov243-c" style={{ animationDelay: "-2.00s" }}>{"a"}</span><span className="ov243-c" style={{ animationDelay: "-1.50s" }}>{"d"}</span><span className="ov243-c" style={{ animationDelay: "-1.00s" }}>{"b"}</span></div>
      </div>
      <div className="ov243-caps">
        <span className="ov243-cap" style={{ animationDelay: "-0.00s" }}>{"Track last index of each word"}</span>
        <span className="ov243-cap" style={{ animationDelay: "-2.67s" }}>{"Update distance on each hit"}</span>
        <span className="ov243-cap" style={{ animationDelay: "-1.33s" }}>{"Keep smallest gap"}</span>
      </div>
      <div className="ov243-goal">{"Goal: Smallest gap between words"}</div>
    </div>
  );
}
