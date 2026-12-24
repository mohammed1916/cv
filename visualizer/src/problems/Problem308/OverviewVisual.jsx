export default function OverviewVisual() {
  return (
    <div className="ov308" role="img" aria-label={"Mutable 2D range sums"}>
      <style>{`
.ov308 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov308-title { font-weight: 600; }
.ov308-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov308-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov308-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov308-lit 4.0s infinite; }
.ov308-arr { color: var(--text-dim); }
.ov308-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov308-cap { grid-area: 1 / 1; opacity: 0; animation: ov308-cap 4.0s infinite; }
.ov308-goal { color: var(--primary); font-weight: 600; }
@keyframes ov308-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov308-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov308 .ov308-c, .ov308 .ov308-cap { animation: none; } .ov308 .ov308-cap { opacity: 0; } .ov308 .ov308-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov308-title">{"Mutable 2D range sums"}</div>
      <div className="ov308-board">
          <div className="ov308-row"><span className="ov308-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov308-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span></div>
          <div className="ov308-row"><span className="ov308-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov308-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov308-caps">
        <span className="ov308-cap" style={{ animationDelay: "-0.00s" }}>{"Update one cell"}</span>
        <span className="ov308-cap" style={{ animationDelay: "-2.67s" }}>{"Adjust covering blocks"}</span>
        <span className="ov308-cap" style={{ animationDelay: "-1.33s" }}>{"Query rectangle sums"}</span>
      </div>
      <div className="ov308-goal">{"Goal: Rectangle sums after updates"}</div>
    </div>
  );
}
