export default function OverviewVisual() {
  return (
    <div className="ov376" role="img" aria-label={"Longest zigzag subsequence"}>
      <style>{`
.ov376 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov376-title { font-weight: 600; }
.ov376-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov376-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov376-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov376-lit 4.0s infinite; }
.ov376-arr { color: var(--text-dim); }
.ov376-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov376-cap { grid-area: 1 / 1; opacity: 0; animation: ov376-cap 4.0s infinite; }
.ov376-goal { color: var(--primary); font-weight: 600; }
@keyframes ov376-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov376-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov376 .ov376-c, .ov376 .ov376-cap { animation: none; } .ov376 .ov376-cap { opacity: 0; } .ov376 .ov376-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov376-title">{"Longest zigzag subsequence"}</div>
      <div className="ov376-board">
          <div className="ov376-row"><span className="ov376-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov376-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span><span className="ov376-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span><span className="ov376-c" style={{ animationDelay: "-2.00s" }}>{"9"}</span><span className="ov376-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov376-c" style={{ animationDelay: "-1.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov376-caps">
        <span className="ov376-cap" style={{ animationDelay: "-0.00s" }}>{"Track up and down runs"}</span>
        <span className="ov376-cap" style={{ animationDelay: "-2.67s" }}>{"Count sign flips"}</span>
        <span className="ov376-cap" style={{ animationDelay: "-1.33s" }}>{"Keep longest alternating"}</span>
      </div>
      <div className="ov376-goal">{"Goal: Longest alternating subsequence"}</div>
    </div>
  );
}
