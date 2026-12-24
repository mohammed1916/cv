export default function OverviewVisual() {
  return (
    <div className="ov262" role="img" aria-label={"Cancellation share per day"}>
      <style>{`
.ov262 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov262-title { font-weight: 600; }
.ov262-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov262-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov262-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov262-lit 4.0s infinite; }
.ov262-arr { color: var(--text-dim); }
.ov262-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov262-cap { grid-area: 1 / 1; opacity: 0; animation: ov262-cap 4.0s infinite; }
.ov262-goal { color: var(--primary); font-weight: 600; }
@keyframes ov262-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov262-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov262 .ov262-c, .ov262 .ov262-cap { animation: none; } .ov262 .ov262-cap { opacity: 0; } .ov262 .ov262-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov262-title">{"Cancellation share per day"}</div>
      <div className="ov262-board">
          <div className="ov262-row"><span className="ov262-c" style={{ animationDelay: "-3.50s" }}>{"trips: 1 ca…"}</span><span className="ov262-c" style={{ animationDelay: "-3.00s" }}>{"2 done"}</span></div>
          <div className="ov262-row"><span className="ov262-c" style={{ animationDelay: "-2.50s" }}>{"3 done"}</span></div>
      </div>
      <div className="ov262-caps">
        <span className="ov262-cap" style={{ animationDelay: "-0.00s" }}>{"Filter out banned users"}</span>
        <span className="ov262-cap" style={{ animationDelay: "-2.67s" }}>{"Group by request day"}</span>
        <span className="ov262-cap" style={{ animationDelay: "-1.33s" }}>{"Divide cancelled by total"}</span>
      </div>
      <div className="ov262-goal">{"Goal: Share of cancellations"}</div>
    </div>
  );
}
