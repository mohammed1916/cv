export default function OverviewVisual() {
  return (
    <div className="ov317" role="img" aria-label={"Shortest total walk to buildings"}>
      <style>{`
.ov317 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov317-title { font-weight: 600; }
.ov317-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov317-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov317-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov317-lit 5.5s infinite; }
.ov317-arr { color: var(--text-dim); }
.ov317-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov317-cap { grid-area: 1 / 1; opacity: 0; animation: ov317-cap 5.5s infinite; }
.ov317-goal { color: var(--primary); font-weight: 600; }
@keyframes ov317-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov317-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov317 .ov317-c, .ov317 .ov317-cap { animation: none; } .ov317 .ov317-cap { opacity: 0; } .ov317 .ov317-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov317-title">{"Shortest total walk to buildings"}</div>
      <div className="ov317-board">
          <div className="ov317-row"><span className="ov317-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span><span className="ov317-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov317-c" style={{ animationDelay: "-4.00s" }}>{"2"}</span></div>
          <div className="ov317-row"><span className="ov317-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov317-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov317-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span></div>
          <div className="ov317-row"><span className="ov317-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov317-c" style={{ animationDelay: "-1.50s" }}>{"1"}</span><span className="ov317-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov317-caps">
        <span className="ov317-cap" style={{ animationDelay: "-0.00s" }}>{"BFS from each building"}</span>
        <span className="ov317-cap" style={{ animationDelay: "-3.67s" }}>{"Add distances per empty cell"}</span>
        <span className="ov317-cap" style={{ animationDelay: "-1.83s" }}>{"Pick smallest total"}</span>
      </div>
      <div className="ov317-goal">{"Goal: Best empty cell distance"}</div>
    </div>
  );
}
