export default function OverviewVisual() {
  return (
    <div className="ov345" role="img" aria-label={"Reverse vowels only"}>
      <style>{`
.ov345 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov345-title { font-weight: 600; }
.ov345-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov345-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov345-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov345-lit 4.0s infinite; }
.ov345-arr { color: var(--text-dim); }
.ov345-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov345-cap { grid-area: 1 / 1; opacity: 0; animation: ov345-cap 4.0s infinite; }
.ov345-goal { color: var(--primary); font-weight: 600; }
@keyframes ov345-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov345-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov345 .ov345-c, .ov345 .ov345-cap { animation: none; } .ov345 .ov345-cap { opacity: 0; } .ov345 .ov345-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov345-title">{"Reverse vowels only"}</div>
      <div className="ov345-board">
          <div className="ov345-row"><span className="ov345-c" style={{ animationDelay: "-3.50s" }}>{"h"}</span><span className="ov345-c" style={{ animationDelay: "-3.00s" }}>{"e"}</span><span className="ov345-c" style={{ animationDelay: "-2.50s" }}>{"l"}</span><span className="ov345-c" style={{ animationDelay: "-2.00s" }}>{"l"}</span><span className="ov345-c" style={{ animationDelay: "-1.50s" }}>{"o"}</span></div>
      </div>
      <div className="ov345-caps">
        <span className="ov345-cap" style={{ animationDelay: "-0.00s" }}>{"Find vowels from left"}</span>
        <span className="ov345-cap" style={{ animationDelay: "-2.67s" }}>{"Find vowels from right"}</span>
        <span className="ov345-cap" style={{ animationDelay: "-1.33s" }}>{"Swap and move inward"}</span>
      </div>
      <div className="ov345-goal">{"Goal: Vowels reversed in place"}</div>
    </div>
  );
}
