export default function OverviewVisual() {
  return (
    <div className="ov355" role="img" aria-label={"Design a social feed"}>
      <style>{`
.ov355 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov355-title { font-weight: 600; }
.ov355-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov355-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov355-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov355-lit 4.0s infinite; }
.ov355-arr { color: var(--text-dim); }
.ov355-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov355-cap { grid-area: 1 / 1; opacity: 0; animation: ov355-cap 4.0s infinite; }
.ov355-goal { color: var(--primary); font-weight: 600; }
@keyframes ov355-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov355-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov355 .ov355-c, .ov355 .ov355-cap { animation: none; } .ov355 .ov355-cap { opacity: 0; } .ov355 .ov355-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov355-title">{"Design a social feed"}</div>
      <div className="ov355-board">
          <div className="ov355-row"><span className="ov355-c" style={{ animationDelay: "-3.50s" }}>{"post 1"}</span><span className="ov355-c" style={{ animationDelay: "-3.00s" }}>{"follow 2"}</span><span className="ov355-c" style={{ animationDelay: "-2.50s" }}>{"feed"}</span></div>
      </div>
      <div className="ov355-caps">
        <span className="ov355-cap" style={{ animationDelay: "-0.00s" }}>{"Record each tweet with time"}</span>
        <span className="ov355-cap" style={{ animationDelay: "-2.67s" }}>{"Merge followed users' tweets"}</span>
        <span className="ov355-cap" style={{ animationDelay: "-1.33s" }}>{"Return newest ten"}</span>
      </div>
      <div className="ov355-goal">{"Goal: Newest visible tweets"}</div>
    </div>
  );
}
