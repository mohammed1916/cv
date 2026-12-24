export default function OverviewVisual() {
  return (
    <div className="ov351" role="img" aria-label={"Android unlock patterns"}>
      <style>{`
.ov351 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov351-title { font-weight: 600; }
.ov351-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov351-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov351-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov351-lit 5.5s infinite; }
.ov351-arr { color: var(--text-dim); }
.ov351-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov351-cap { grid-area: 1 / 1; opacity: 0; animation: ov351-cap 5.5s infinite; }
.ov351-goal { color: var(--primary); font-weight: 600; }
@keyframes ov351-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov351-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov351 .ov351-c, .ov351 .ov351-cap { animation: none; } .ov351 .ov351-cap { opacity: 0; } .ov351 .ov351-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov351-title">{"Android unlock patterns"}</div>
      <div className="ov351-board">
          <div className="ov351-row"><span className="ov351-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span><span className="ov351-c" style={{ animationDelay: "-4.50s" }}>{"2"}</span><span className="ov351-c" style={{ animationDelay: "-4.00s" }}>{"3"}</span></div>
          <div className="ov351-row"><span className="ov351-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov351-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov351-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span></div>
          <div className="ov351-row"><span className="ov351-c" style={{ animationDelay: "-2.00s" }}>{"7"}</span><span className="ov351-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span><span className="ov351-c" style={{ animationDelay: "-1.00s" }}>{"9"}</span></div>
      </div>
      <div className="ov351-caps">
        <span className="ov351-cap" style={{ animationDelay: "-0.00s" }}>{"Choose a start key"}</span>
        <span className="ov351-cap" style={{ animationDelay: "-3.67s" }}>{"Walk to adjacent keys"}</span>
        <span className="ov351-cap" style={{ animationDelay: "-1.83s" }}>{"Skip keys that would be jumped"}</span>
      </div>
      <div className="ov351-goal">{"Goal: Count unlock patterns"}</div>
    </div>
  );
}
