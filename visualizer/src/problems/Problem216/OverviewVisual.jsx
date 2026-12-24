export default function OverviewVisual() {
  return (
    <div className="ov216" role="img" aria-label={"Digit sets with fixed sum"}>
      <style>{`
.ov216 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov216-title { font-weight: 600; }
.ov216-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov216-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov216-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov216-lit 5.5s infinite; }
.ov216-arr { color: var(--text-dim); }
.ov216-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov216-cap { grid-area: 1 / 1; opacity: 0; animation: ov216-cap 5.5s infinite; }
.ov216-goal { color: var(--primary); font-weight: 600; }
@keyframes ov216-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov216-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov216 .ov216-c, .ov216 .ov216-cap { animation: none; } .ov216 .ov216-cap { opacity: 0; } .ov216 .ov216-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov216-title">{"Digit sets with fixed sum"}</div>
      <div className="ov216-board">
          <div className="ov216-row"><span className="ov216-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span><span className="ov216-c" style={{ animationDelay: "-4.50s" }}>{"2"}</span><span className="ov216-c" style={{ animationDelay: "-4.00s" }}>{"3"}</span><span className="ov216-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov216-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov216-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov216-c" style={{ animationDelay: "-2.00s" }}>{"7"}</span><span className="ov216-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span><span className="ov216-c" style={{ animationDelay: "-1.00s" }}>{"9"}</span></div>
      </div>
      <div className="ov216-caps">
        <span className="ov216-cap" style={{ animationDelay: "-0.00s" }}>{"Choose k distinct digits"}</span>
        <span className="ov216-cap" style={{ animationDelay: "-3.67s" }}>{"Keep sums equal to n"}</span>
        <span className="ov216-cap" style={{ animationDelay: "-1.83s" }}>{"Record each set once"}</span>
      </div>
      <div className="ov216-goal">{"Goal: All valid digit sets"}</div>
    </div>
  );
}
