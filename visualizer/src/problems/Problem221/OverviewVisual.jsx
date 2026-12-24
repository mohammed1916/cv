export default function OverviewVisual() {
  return (
    <div className="ov221" role="img" aria-label={"Largest all-ones square"}>
      <style>{`
.ov221 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov221-title { font-weight: 600; }
.ov221-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov221-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov221-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov221-lit 9.0s infinite; }
.ov221-arr { color: var(--text-dim); }
.ov221-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov221-cap { grid-area: 1 / 1; opacity: 0; animation: ov221-cap 9.0s infinite; }
.ov221-goal { color: var(--primary); font-weight: 600; }
@keyframes ov221-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 4.44% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.44%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov221-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov221 .ov221-c, .ov221 .ov221-cap { animation: none; } .ov221 .ov221-cap { opacity: 0; } .ov221 .ov221-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov221-title">{"Largest all-ones square"}</div>
      <div className="ov221-board">
          <div className="ov221-row"><span className="ov221-c" style={{ animationDelay: "-8.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-8.00s" }}>{"0"}</span><span className="ov221-c" style={{ animationDelay: "-7.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-7.00s" }}>{"0"}</span></div>
          <div className="ov221-row"><span className="ov221-c" style={{ animationDelay: "-6.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-6.00s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-5.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span></div>
          <div className="ov221-row"><span className="ov221-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span></div>
          <div className="ov221-row"><span className="ov221-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov221-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov221-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov221-c" style={{ animationDelay: "-1.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov221-caps">
        <span className="ov221-cap" style={{ animationDelay: "-0.00s" }}>{"Grow square from bottom-right"}</span>
        <span className="ov221-cap" style={{ animationDelay: "-6.00s" }}>{"Take min of up, left, diagonal"}</span>
        <span className="ov221-cap" style={{ animationDelay: "-3.00s" }}>{"Track the best side"}</span>
      </div>
      <div className="ov221-goal">{"Goal: Area of biggest square"}</div>
    </div>
  );
}
