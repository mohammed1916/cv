export default function OverviewVisual() {
  return (
    <div className="ov277" role="img" aria-label={"Find the celebrity"}>
      <style>{`
.ov277 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov277-title { font-weight: 600; }
.ov277-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov277-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov277-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov277-lit 5.5s infinite; }
.ov277-arr { color: var(--text-dim); }
.ov277-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov277-cap { grid-area: 1 / 1; opacity: 0; animation: ov277-cap 5.5s infinite; }
.ov277-goal { color: var(--primary); font-weight: 600; }
@keyframes ov277-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov277-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov277 .ov277-c, .ov277 .ov277-cap { animation: none; } .ov277 .ov277-cap { opacity: 0; } .ov277 .ov277-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov277-title">{"Find the celebrity"}</div>
      <div className="ov277-board">
          <div className="ov277-row"><span className="ov277-c" style={{ animationDelay: "-5.00s" }}>{"0"}</span><span className="ov277-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov277-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span></div>
          <div className="ov277-row"><span className="ov277-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov277-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov277-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
          <div className="ov277-row"><span className="ov277-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov277-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov277-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov277-caps">
        <span className="ov277-cap" style={{ animationDelay: "-0.00s" }}>{"Pick candidate by elimination"}</span>
        <span className="ov277-cap" style={{ animationDelay: "-3.67s" }}>{"Ask knows(candidate, next)"}</span>
        <span className="ov277-cap" style={{ animationDelay: "-1.83s" }}>{"Verify candidate knows nobody"}</span>
      </div>
      <div className="ov277-goal">{"Goal: Celebrity index or -1"}</div>
    </div>
  );
}
