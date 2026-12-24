export default function OverviewVisual() {
  return (
    <div className="ov418" role="img" aria-label={"Sentence screen fitting"}>
      <style>{`
.ov418 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov418-title { font-weight: 600; }
.ov418-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov418-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov418-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov418-lit 4.0s infinite; }
.ov418-arr { color: var(--text-dim); }
.ov418-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov418-cap { grid-area: 1 / 1; opacity: 0; animation: ov418-cap 4.0s infinite; }
.ov418-goal { color: var(--primary); font-weight: 600; }
@keyframes ov418-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov418-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov418 .ov418-c, .ov418 .ov418-cap { animation: none; } .ov418 .ov418-cap { opacity: 0; } .ov418 .ov418-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov418-title">{"Sentence screen fitting"}</div>
      <div className="ov418-board">
          <div className="ov418-row"><span className="ov418-c" style={{ animationDelay: "-3.50s" }}>{"the"}</span><span className="ov418-c" style={{ animationDelay: "-3.00s" }}>{"cat"}</span></div>
          <div className="ov418-row"><span className="ov418-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span><span className="ov418-c" style={{ animationDelay: "-2.00s" }}>{"dog"}</span></div>
      </div>
      <div className="ov418-caps">
        <span className="ov418-cap" style={{ animationDelay: "-0.00s" }}>{"Fill each row with words"}</span>
        <span className="ov418-cap" style={{ animationDelay: "-2.67s" }}>{"Wrap whole words only"}</span>
        <span className="ov418-cap" style={{ animationDelay: "-1.33s" }}>{"Repeat sentence to fill screen"}</span>
      </div>
      <div className="ov418-goal">{"Goal: Full sentences that fit"}</div>
    </div>
  );
}
