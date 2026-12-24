export default function OverviewVisual() {
  return (
    <div className="ov329" role="img" aria-label={"Longest increasing path in grid"}>
      <style>{`
.ov329 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov329-title { font-weight: 600; }
.ov329-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov329-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov329-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov329-lit 5.5s infinite; }
.ov329-arr { color: var(--text-dim); }
.ov329-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov329-cap { grid-area: 1 / 1; opacity: 0; animation: ov329-cap 5.5s infinite; }
.ov329-goal { color: var(--primary); font-weight: 600; }
@keyframes ov329-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov329-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov329 .ov329-c, .ov329 .ov329-cap { animation: none; } .ov329 .ov329-cap { opacity: 0; } .ov329 .ov329-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov329-title">{"Longest increasing path in grid"}</div>
      <div className="ov329-board">
          <div className="ov329-row"><span className="ov329-c" style={{ animationDelay: "-5.00s" }}>{"9"}</span><span className="ov329-c" style={{ animationDelay: "-4.50s" }}>{"9"}</span><span className="ov329-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span></div>
          <div className="ov329-row"><span className="ov329-c" style={{ animationDelay: "-3.50s" }}>{"6"}</span><span className="ov329-c" style={{ animationDelay: "-3.00s" }}>{"6"}</span><span className="ov329-c" style={{ animationDelay: "-2.50s" }}>{"8"}</span></div>
          <div className="ov329-row"><span className="ov329-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov329-c" style={{ animationDelay: "-1.50s" }}>{"1"}</span><span className="ov329-c" style={{ animationDelay: "-1.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov329-caps">
        <span className="ov329-cap" style={{ animationDelay: "-0.00s" }}>{"Move to strictly larger neighbour"}</span>
        <span className="ov329-cap" style={{ animationDelay: "-3.67s" }}>{"Memoise path lengths"}</span>
        <span className="ov329-cap" style={{ animationDelay: "-1.83s" }}>{"Keep the longest"}</span>
      </div>
      <div className="ov329-goal">{"Goal: Longest increasing path"}</div>
    </div>
  );
}
