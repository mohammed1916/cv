export default function OverviewVisual() {
  return (
    <div className="ov334" role="img" aria-label={"Increasing triplet"}>
      <style>{`
.ov334 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov334-title { font-weight: 600; }
.ov334-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov334-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov334-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov334-lit 4.5s infinite; }
.ov334-arr { color: var(--text-dim); }
.ov334-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov334-cap { grid-area: 1 / 1; opacity: 0; animation: ov334-cap 4.5s infinite; }
.ov334-goal { color: var(--primary); font-weight: 600; }
@keyframes ov334-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov334-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov334 .ov334-c, .ov334 .ov334-cap { animation: none; } .ov334 .ov334-cap { opacity: 0; } .ov334 .ov334-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov334-title">{"Increasing triplet"}</div>
      <div className="ov334-board">
          <div className="ov334-row"><span className="ov334-c" style={{ animationDelay: "-4.00s" }}>{"5"}</span><span className="ov334-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov334-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov334-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span><span className="ov334-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov334-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov334-c" style={{ animationDelay: "-1.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov334-caps">
        <span className="ov334-cap" style={{ animationDelay: "-0.00s" }}>{"Track smallest value seen"}</span>
        <span className="ov334-cap" style={{ animationDelay: "-3.00s" }}>{"Track second smallest"}</span>
        <span className="ov334-cap" style={{ animationDelay: "-1.50s" }}>{"Any larger value completes"}</span>
      </div>
      <div className="ov334-goal">{"Goal: Three increasing values?"}</div>
    </div>
  );
}
