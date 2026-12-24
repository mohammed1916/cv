export default function OverviewVisual() {
  return (
    <div className="ov284" role="img" aria-label={"Peekable iterator"}>
      <style>{`
.ov284 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov284-title { font-weight: 600; }
.ov284-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov284-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov284-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov284-lit 4.0s infinite; }
.ov284-arr { color: var(--text-dim); }
.ov284-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov284-cap { grid-area: 1 / 1; opacity: 0; animation: ov284-cap 4.0s infinite; }
.ov284-goal { color: var(--primary); font-weight: 600; }
@keyframes ov284-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov284-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov284 .ov284-c, .ov284 .ov284-cap { animation: none; } .ov284 .ov284-cap { opacity: 0; } .ov284 .ov284-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov284-title">{"Peekable iterator"}</div>
      <div className="ov284-board">
          <div className="ov284-row"><span className="ov284-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov284-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span><span className="ov284-c" style={{ animationDelay: "-2.50s" }}>{"9"}</span></div>
      </div>
      <div className="ov284-caps">
        <span className="ov284-cap" style={{ animationDelay: "-0.00s" }}>{"Cache the next value"}</span>
        <span className="ov284-cap" style={{ animationDelay: "-2.67s" }}>{"Peek reads cache"}</span>
        <span className="ov284-cap" style={{ animationDelay: "-1.33s" }}>{"Next returns cache then advances"}</span>
      </div>
      <div className="ov284-goal">{"Goal: Peek without consuming"}</div>
    </div>
  );
}
