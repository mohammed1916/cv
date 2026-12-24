export default function OverviewVisual() {
  return (
    <div className="ov387" role="img" aria-label={"First unique letter"}>
      <style>{`
.ov387 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov387-title { font-weight: 600; }
.ov387-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov387-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov387-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov387-lit 5.0s infinite; }
.ov387-arr { color: var(--text-dim); }
.ov387-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov387-cap { grid-area: 1 / 1; opacity: 0; animation: ov387-cap 5.0s infinite; }
.ov387-goal { color: var(--primary); font-weight: 600; }
@keyframes ov387-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov387-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov387 .ov387-c, .ov387 .ov387-cap { animation: none; } .ov387 .ov387-cap { opacity: 0; } .ov387 .ov387-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov387-title">{"First unique letter"}</div>
      <div className="ov387-board">
          <div className="ov387-row"><span className="ov387-c" style={{ animationDelay: "-4.50s" }}>{"l"}</span><span className="ov387-c" style={{ animationDelay: "-4.00s" }}>{"e"}</span><span className="ov387-c" style={{ animationDelay: "-3.50s" }}>{"e"}</span><span className="ov387-c" style={{ animationDelay: "-3.00s" }}>{"t"}</span><span className="ov387-c" style={{ animationDelay: "-2.50s" }}>{"c"}</span><span className="ov387-c" style={{ animationDelay: "-2.00s" }}>{"o"}</span><span className="ov387-c" style={{ animationDelay: "-1.50s" }}>{"d"}</span><span className="ov387-c" style={{ animationDelay: "-1.00s" }}>{"e"}</span></div>
      </div>
      <div className="ov387-caps">
        <span className="ov387-cap" style={{ animationDelay: "-0.00s" }}>{"Count letter frequencies"}</span>
        <span className="ov387-cap" style={{ animationDelay: "-3.33s" }}>{"Scan for count one"}</span>
        <span className="ov387-cap" style={{ animationDelay: "-1.67s" }}>{"Return first index"}</span>
      </div>
      <div className="ov387-goal">{"Goal: Index of first unique letter"}</div>
    </div>
  );
}
