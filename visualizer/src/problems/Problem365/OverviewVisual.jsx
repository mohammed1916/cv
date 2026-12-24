export default function OverviewVisual() {
  return (
    <div className="ov365" role="img" aria-label={"Two jugs target"}>
      <style>{`
.ov365 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov365-title { font-weight: 600; }
.ov365-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov365-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov365-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov365-lit 4.0s infinite; }
.ov365-arr { color: var(--text-dim); }
.ov365-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov365-cap { grid-area: 1 / 1; opacity: 0; animation: ov365-cap 4.0s infinite; }
.ov365-goal { color: var(--primary); font-weight: 600; }
@keyframes ov365-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov365-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov365 .ov365-c, .ov365 .ov365-cap { animation: none; } .ov365 .ov365-cap { opacity: 0; } .ov365 .ov365-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov365-title">{"Two jugs target"}</div>
      <div className="ov365-board">
          <div className="ov365-row"><span className="ov365-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov365-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov365-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span></div>
      </div>
      <div className="ov365-caps">
        <span className="ov365-cap" style={{ animationDelay: "-0.00s" }}>{"Fill a jug"}</span>
        <span className="ov365-cap" style={{ animationDelay: "-2.67s" }}>{"Pour into the other"}</span>
        <span className="ov365-cap" style={{ animationDelay: "-1.33s" }}>{"Track reachable totals"}</span>
      </div>
      <div className="ov365-goal">{"Goal: Exact target reachable?"}</div>
    </div>
  );
}
