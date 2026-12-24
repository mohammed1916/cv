export default function OverviewVisual() {
  return (
    <div className="ov256" role="img" aria-label={"Paint houses in three colours"}>
      <style>{`
.ov256 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov256-title { font-weight: 600; }
.ov256-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov256-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov256-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov256-lit 5.5s infinite; }
.ov256-arr { color: var(--text-dim); }
.ov256-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov256-cap { grid-area: 1 / 1; opacity: 0; animation: ov256-cap 5.5s infinite; }
.ov256-goal { color: var(--primary); font-weight: 600; }
@keyframes ov256-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov256-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov256 .ov256-c, .ov256 .ov256-cap { animation: none; } .ov256 .ov256-cap { opacity: 0; } .ov256 .ov256-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov256-title">{"Paint houses in three colours"}</div>
      <div className="ov256-board">
          <div className="ov256-row"><span className="ov256-c" style={{ animationDelay: "-5.00s" }}>{"14"}</span><span className="ov256-c" style={{ animationDelay: "-4.50s" }}>{"2"}</span><span className="ov256-c" style={{ animationDelay: "-4.00s" }}>{"11"}</span></div>
          <div className="ov256-row"><span className="ov256-c" style={{ animationDelay: "-3.50s" }}>{"13"}</span><span className="ov256-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span><span className="ov256-c" style={{ animationDelay: "-2.50s" }}>{"19"}</span></div>
          <div className="ov256-row"><span className="ov256-c" style={{ animationDelay: "-2.00s" }}>{"17"}</span><span className="ov256-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span><span className="ov256-c" style={{ animationDelay: "-1.00s" }}>{"5"}</span></div>
      </div>
      <div className="ov256-caps">
        <span className="ov256-cap" style={{ animationDelay: "-0.00s" }}>{"Choose a colour per house"}</span>
        <span className="ov256-cap" style={{ animationDelay: "-3.67s" }}>{"Neighbours must differ"}</span>
        <span className="ov256-cap" style={{ animationDelay: "-1.83s" }}>{"Keep cheapest running total"}</span>
      </div>
      <div className="ov256-goal">{"Goal: Minimum painting cost"}</div>
    </div>
  );
}
