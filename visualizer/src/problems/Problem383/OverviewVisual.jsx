export default function OverviewVisual() {
  return (
    <div className="ov383" role="img" aria-label={"Build ransom note"}>
      <style>{`
.ov383 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov383-title { font-weight: 600; }
.ov383-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov383-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov383-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov383-lit 4.5s infinite; }
.ov383-arr { color: var(--text-dim); }
.ov383-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov383-cap { grid-area: 1 / 1; opacity: 0; animation: ov383-cap 4.5s infinite; }
.ov383-goal { color: var(--primary); font-weight: 600; }
@keyframes ov383-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov383-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov383 .ov383-c, .ov383 .ov383-cap { animation: none; } .ov383 .ov383-cap { opacity: 0; } .ov383 .ov383-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov383-title">{"Build ransom note"}</div>
      <div className="ov383-board">
          <div className="ov383-row"><span className="ov383-c" style={{ animationDelay: "-4.00s" }}>{"a"}</span><span className="ov383-c" style={{ animationDelay: "-3.50s" }}>{"b"}</span><span className="ov383-c" style={{ animationDelay: "-3.00s" }}>{"c"}</span></div>
          <div className="ov383-row"><span className="ov383-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span><span className="ov383-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span><span className="ov383-c" style={{ animationDelay: "-1.50s" }}>{"b"}</span><span className="ov383-c" style={{ animationDelay: "-1.00s" }}>{"c"}</span></div>
      </div>
      <div className="ov383-caps">
        <span className="ov383-cap" style={{ animationDelay: "-0.00s" }}>{"Count magazine letters"}</span>
        <span className="ov383-cap" style={{ animationDelay: "-3.00s" }}>{"Use letters for note"}</span>
        <span className="ov383-cap" style={{ animationDelay: "-1.50s" }}>{"Any missing letter fails"}</span>
      </div>
      <div className="ov383-goal">{"Goal: Can build note?"}</div>
    </div>
  );
}
