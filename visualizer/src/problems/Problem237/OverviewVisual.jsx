export default function OverviewVisual() {
  return (
    <div className="ov237" role="img" aria-label={"Delete a node given only itself"}>
      <style>{`
.ov237 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov237-title { font-weight: 600; }
.ov237-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov237-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov237-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov237-lit 4.0s infinite; }
.ov237-arr { color: var(--text-dim); }
.ov237-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov237-cap { grid-area: 1 / 1; opacity: 0; animation: ov237-cap 4.0s infinite; }
.ov237-goal { color: var(--primary); font-weight: 600; }
@keyframes ov237-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov237-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov237 .ov237-c, .ov237 .ov237-cap { animation: none; } .ov237 .ov237-cap { opacity: 0; } .ov237 .ov237-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov237-title">{"Delete a node given only itself"}</div>
      <div className="ov237-board">
          <div className="ov237-row"><span className="ov237-c" style={{ animationDelay: "-3.50s" }}>{"4"}</span><span className="ov237-arr">{"→"}</span><span className="ov237-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov237-arr">{"→"}</span><span className="ov237-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov237-arr">{"→"}</span><span className="ov237-c" style={{ animationDelay: "-2.00s" }}>{"9"}</span></div>
      </div>
      <div className="ov237-caps">
        <span className="ov237-cap" style={{ animationDelay: "-0.00s" }}>{"Copy next value into node"}</span>
        <span className="ov237-cap" style={{ animationDelay: "-2.67s" }}>{"Skip the next node"}</span>
        <span className="ov237-cap" style={{ animationDelay: "-1.33s" }}>{"Only the node is known"}</span>
      </div>
      <div className="ov237-goal">{"Goal: Node removed without head"}</div>
    </div>
  );
}
