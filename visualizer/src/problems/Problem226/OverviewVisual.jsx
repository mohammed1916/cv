export default function OverviewVisual() {
  return (
    <div className="ov226" role="img" aria-label={"Mirror a tree"}>
      <style>{`
.ov226 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov226-title { font-weight: 600; }
.ov226-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov226-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov226-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov226-lit 4.5s infinite; }
.ov226-arr { color: var(--text-dim); }
.ov226-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov226-cap { grid-area: 1 / 1; opacity: 0; animation: ov226-cap 4.5s infinite; }
.ov226-goal { color: var(--primary); font-weight: 600; }
@keyframes ov226-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov226-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov226 .ov226-c, .ov226 .ov226-cap { animation: none; } .ov226 .ov226-cap { opacity: 0; } .ov226 .ov226-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov226-title">{"Mirror a tree"}</div>
      <div className="ov226-board">
          <div className="ov226-row"><span className="ov226-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span></div>
          <div className="ov226-row"><span className="ov226-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov226-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span></div>
          <div className="ov226-row"><span className="ov226-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov226-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov226-c" style={{ animationDelay: "-1.50s" }}>{"6"}</span><span className="ov226-c" style={{ animationDelay: "-1.00s" }}>{"9"}</span></div>
      </div>
      <div className="ov226-caps">
        <span className="ov226-cap" style={{ animationDelay: "-0.00s" }}>{"Visit each node"}</span>
        <span className="ov226-cap" style={{ animationDelay: "-3.00s" }}>{"Swap left and right"}</span>
        <span className="ov226-cap" style={{ animationDelay: "-1.50s" }}>{"Recurse on children"}</span>
      </div>
      <div className="ov226-goal">{"Goal: Mirrored tree"}</div>
    </div>
  );
}
