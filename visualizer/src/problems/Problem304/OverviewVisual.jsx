export default function OverviewVisual() {
  return (
    <div className="ov304" role="img" aria-label={"Immutable 2D range sums"}>
      <style>{`
.ov304 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov304-title { font-weight: 600; }
.ov304-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov304-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov304-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov304-lit 5.5s infinite; }
.ov304-arr { color: var(--text-dim); }
.ov304-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov304-cap { grid-area: 1 / 1; opacity: 0; animation: ov304-cap 5.5s infinite; }
.ov304-goal { color: var(--primary); font-weight: 600; }
@keyframes ov304-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov304-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov304 .ov304-c, .ov304 .ov304-cap { animation: none; } .ov304 .ov304-cap { opacity: 0; } .ov304 .ov304-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov304-title">{"Immutable 2D range sums"}</div>
      <div className="ov304-board">
          <div className="ov304-row"><span className="ov304-c" style={{ animationDelay: "-5.00s" }}>{"3"}</span><span className="ov304-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov304-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span></div>
          <div className="ov304-row"><span className="ov304-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov304-c" style={{ animationDelay: "-3.00s" }}>{"6"}</span><span className="ov304-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov304-row"><span className="ov304-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov304-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov304-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov304-caps">
        <span className="ov304-cap" style={{ animationDelay: "-0.00s" }}>{"Build 2D prefix sums"}</span>
        <span className="ov304-cap" style={{ animationDelay: "-3.67s" }}>{"Use four corners"}</span>
        <span className="ov304-cap" style={{ animationDelay: "-1.83s" }}>{"Inclusion-exclusion gives area"}</span>
      </div>
      <div className="ov304-goal">{"Goal: Rectangle sum"}</div>
    </div>
  );
}
