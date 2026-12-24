export default function OverviewVisual() {
  return (
    <div className="ov305" role="img" aria-label={"Islands added one by one"}>
      <style>{`
.ov305 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov305-title { font-weight: 600; }
.ov305-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov305-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov305-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov305-lit 5.5s infinite; }
.ov305-arr { color: var(--text-dim); }
.ov305-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov305-cap { grid-area: 1 / 1; opacity: 0; animation: ov305-cap 5.5s infinite; }
.ov305-goal { color: var(--primary); font-weight: 600; }
@keyframes ov305-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov305-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov305 .ov305-c, .ov305 .ov305-cap { animation: none; } .ov305 .ov305-cap { opacity: 0; } .ov305 .ov305-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov305-title">{"Islands added one by one"}</div>
      <div className="ov305-board">
          <div className="ov305-row"><span className="ov305-c" style={{ animationDelay: "-5.00s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-4.00s" }}>{"0"}</span></div>
          <div className="ov305-row"><span className="ov305-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span></div>
          <div className="ov305-row"><span className="ov305-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov305-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov305-caps">
        <span className="ov305-cap" style={{ animationDelay: "-0.00s" }}>{"Turn a cell into land"}</span>
        <span className="ov305-cap" style={{ animationDelay: "-3.67s" }}>{"Merge with land neighbours"}</span>
        <span className="ov305-cap" style={{ animationDelay: "-1.83s" }}>{"Count separate islands"}</span>
      </div>
      <div className="ov305-goal">{"Goal: Island count after each add"}</div>
    </div>
  );
}
