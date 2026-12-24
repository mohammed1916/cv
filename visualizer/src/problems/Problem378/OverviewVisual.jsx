export default function OverviewVisual() {
  return (
    <div className="ov378" role="img" aria-label={"Kth smallest in sorted grid"}>
      <style>{`
.ov378 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov378-title { font-weight: 600; }
.ov378-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov378-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov378-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov378-lit 5.5s infinite; }
.ov378-arr { color: var(--text-dim); }
.ov378-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov378-cap { grid-area: 1 / 1; opacity: 0; animation: ov378-cap 5.5s infinite; }
.ov378-goal { color: var(--primary); font-weight: 600; }
@keyframes ov378-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov378-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov378 .ov378-c, .ov378 .ov378-cap { animation: none; } .ov378 .ov378-cap { opacity: 0; } .ov378 .ov378-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov378-title">{"Kth smallest in sorted grid"}</div>
      <div className="ov378-board">
          <div className="ov378-row"><span className="ov378-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span><span className="ov378-c" style={{ animationDelay: "-4.50s" }}>{"5"}</span><span className="ov378-c" style={{ animationDelay: "-4.00s" }}>{"9"}</span></div>
          <div className="ov378-row"><span className="ov378-c" style={{ animationDelay: "-3.50s" }}>{"10"}</span><span className="ov378-c" style={{ animationDelay: "-3.00s" }}>{"11"}</span><span className="ov378-c" style={{ animationDelay: "-2.50s" }}>{"13"}</span></div>
          <div className="ov378-row"><span className="ov378-c" style={{ animationDelay: "-2.00s" }}>{"12"}</span><span className="ov378-c" style={{ animationDelay: "-1.50s" }}>{"13"}</span><span className="ov378-c" style={{ animationDelay: "-1.00s" }}>{"15"}</span></div>
      </div>
      <div className="ov378-caps">
        <span className="ov378-cap" style={{ animationDelay: "-0.00s" }}>{"Pick candidate value"}</span>
        <span className="ov378-cap" style={{ animationDelay: "-3.67s" }}>{"Count cells not above it"}</span>
        <span className="ov378-cap" style={{ animationDelay: "-1.83s" }}>{"Binary search the answer"}</span>
      </div>
      <div className="ov378-goal">{"Goal: kth smallest value"}</div>
    </div>
  );
}
