export default function OverviewVisual() {
  return (
    <div className="ov358" role="img" aria-label={"Rearrange with k spacing"}>
      <style>{`
.ov358 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov358-title { font-weight: 600; }
.ov358-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov358-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov358-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov358-lit 4.0s infinite; }
.ov358-arr { color: var(--text-dim); }
.ov358-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov358-cap { grid-area: 1 / 1; opacity: 0; animation: ov358-cap 4.0s infinite; }
.ov358-goal { color: var(--primary); font-weight: 600; }
@keyframes ov358-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov358-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov358 .ov358-c, .ov358 .ov358-cap { animation: none; } .ov358 .ov358-cap { opacity: 0; } .ov358 .ov358-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov358-title">{"Rearrange with k spacing"}</div>
      <div className="ov358-board">
          <div className="ov358-row"><span className="ov358-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov358-c" style={{ animationDelay: "-3.00s" }}>{"a"}</span><span className="ov358-c" style={{ animationDelay: "-2.50s" }}>{"b"}</span><span className="ov358-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span><span className="ov358-c" style={{ animationDelay: "-1.50s" }}>{"c"}</span><span className="ov358-c" style={{ animationDelay: "-1.00s" }}>{"c"}</span></div>
      </div>
      <div className="ov358-caps">
        <span className="ov358-cap" style={{ animationDelay: "-0.00s" }}>{"Count letter frequencies"}</span>
        <span className="ov358-cap" style={{ animationDelay: "-2.67s" }}>{"Place most frequent first"}</span>
        <span className="ov358-cap" style={{ animationDelay: "-1.33s" }}>{"Keep k spacing"}</span>
      </div>
      <div className="ov358-goal">{"Goal: Rearranged string or impossible"}</div>
    </div>
  );
}
