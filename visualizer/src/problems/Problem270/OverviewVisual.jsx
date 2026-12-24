export default function OverviewVisual() {
  return (
    <div className="ov270" role="img" aria-label={"Closest value in BST"}>
      <style>{`
.ov270 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov270-title { font-weight: 600; }
.ov270-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov270-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov270-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov270-lit 4.0s infinite; }
.ov270-arr { color: var(--text-dim); }
.ov270-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov270-cap { grid-area: 1 / 1; opacity: 0; animation: ov270-cap 4.0s infinite; }
.ov270-goal { color: var(--primary); font-weight: 600; }
@keyframes ov270-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov270-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov270 .ov270-c, .ov270 .ov270-cap { animation: none; } .ov270 .ov270-cap { opacity: 0; } .ov270 .ov270-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov270-title">{"Closest value in BST"}</div>
      <div className="ov270-board">
          <div className="ov270-row"><span className="ov270-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span></div>
          <div className="ov270-row"><span className="ov270-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov270-c" style={{ animationDelay: "-2.50s" }}>{"5"}</span></div>
          <div className="ov270-row"><span className="ov270-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov270-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span></div>
      </div>
      <div className="ov270-caps">
        <span className="ov270-cap" style={{ animationDelay: "-0.00s" }}>{"Walk toward target"}</span>
        <span className="ov270-cap" style={{ animationDelay: "-2.67s" }}>{"Track closest value"}</span>
        <span className="ov270-cap" style={{ animationDelay: "-1.33s" }}>{"Step into the smaller gap"}</span>
      </div>
      <div className="ov270-goal">{"Goal: Closest stored value"}</div>
    </div>
  );
}
