export default function OverviewVisual() {
  return (
    <div className="ov348" role="img" aria-label={"Tic-tac-toe winner"}>
      <style>{`
.ov348 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov348-title { font-weight: 600; }
.ov348-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov348-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov348-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov348-lit 5.5s infinite; }
.ov348-arr { color: var(--text-dim); }
.ov348-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov348-cap { grid-area: 1 / 1; opacity: 0; animation: ov348-cap 5.5s infinite; }
.ov348-goal { color: var(--primary); font-weight: 600; }
@keyframes ov348-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov348-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov348 .ov348-c, .ov348 .ov348-cap { animation: none; } .ov348 .ov348-cap { opacity: 0; } .ov348 .ov348-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov348-title">{"Tic-tac-toe winner"}</div>
      <div className="ov348-board">
          <div className="ov348-row"><span className="ov348-c" style={{ animationDelay: "-5.00s" }}>{"X"}</span><span className="ov348-c" style={{ animationDelay: "-4.50s" }}>{"."}</span><span className="ov348-c" style={{ animationDelay: "-4.00s" }}>{"."}</span></div>
          <div className="ov348-row"><span className="ov348-c" style={{ animationDelay: "-3.50s" }}>{"."}</span><span className="ov348-c" style={{ animationDelay: "-3.00s" }}>{"X"}</span><span className="ov348-c" style={{ animationDelay: "-2.50s" }}>{"."}</span></div>
          <div className="ov348-row"><span className="ov348-c" style={{ animationDelay: "-2.00s" }}>{"."}</span><span className="ov348-c" style={{ animationDelay: "-1.50s" }}>{"."}</span><span className="ov348-c" style={{ animationDelay: "-1.00s" }}>{"X"}</span></div>
      </div>
      <div className="ov348-caps">
        <span className="ov348-cap" style={{ animationDelay: "-0.00s" }}>{"Record the move"}</span>
        <span className="ov348-cap" style={{ animationDelay: "-3.67s" }}>{"Count row, column, diagonals"}</span>
        <span className="ov348-cap" style={{ animationDelay: "-1.83s" }}>{"Full line means win"}</span>
      </div>
      <div className="ov348-goal">{"Goal: Winner after each move"}</div>
    </div>
  );
}
