export default function OverviewVisual() {
  return (
    <div className="ov297" role="img" aria-label={"Serialize a tree"}>
      <style>{`
.ov297 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov297-title { font-weight: 600; }
.ov297-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov297-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov297-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov297-lit 4.0s infinite; }
.ov297-arr { color: var(--text-dim); }
.ov297-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov297-cap { grid-area: 1 / 1; opacity: 0; animation: ov297-cap 4.0s infinite; }
.ov297-goal { color: var(--primary); font-weight: 600; }
@keyframes ov297-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov297-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov297 .ov297-c, .ov297 .ov297-cap { animation: none; } .ov297 .ov297-cap { opacity: 0; } .ov297 .ov297-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov297-title">{"Serialize a tree"}</div>
      <div className="ov297-board">
          <div className="ov297-row"><span className="ov297-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span></div>
          <div className="ov297-row"><span className="ov297-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov297-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov297-row"><span className="ov297-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov297-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span></div>
      </div>
      <div className="ov297-caps">
        <span className="ov297-cap" style={{ animationDelay: "-0.00s" }}>{"Write nodes preorder"}</span>
        <span className="ov297-cap" style={{ animationDelay: "-2.67s" }}>{"Mark empty slots"}</span>
        <span className="ov297-cap" style={{ animationDelay: "-1.33s" }}>{"Rebuild from the string"}</span>
      </div>
      <div className="ov297-goal">{"Goal: Tree round trip"}</div>
    </div>
  );
}
