export default function OverviewVisual() {
  return (
    <div className="ov405" role="img" aria-label={"Number to hexadecimal"}>
      <style>{`
.ov405 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov405-title { font-weight: 600; }
.ov405-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov405-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov405-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov405-lit 4.0s infinite; }
.ov405-arr { color: var(--text-dim); }
.ov405-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov405-cap { grid-area: 1 / 1; opacity: 0; animation: ov405-cap 4.0s infinite; }
.ov405-goal { color: var(--primary); font-weight: 600; }
@keyframes ov405-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov405-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov405 .ov405-c, .ov405 .ov405-cap { animation: none; } .ov405 .ov405-cap { opacity: 0; } .ov405 .ov405-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov405-title">{"Number to hexadecimal"}</div>
      <div className="ov405-board">
          <div className="ov405-row"><span className="ov405-c" style={{ animationDelay: "-3.50s" }}>{"26"}</span><span className="ov405-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov405-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span></div>
      </div>
      <div className="ov405-caps">
        <span className="ov405-cap" style={{ animationDelay: "-0.00s" }}>{"Take 4 bits at a time"}</span>
        <span className="ov405-cap" style={{ animationDelay: "-2.67s" }}>{"Map to hex digit"}</span>
        <span className="ov405-cap" style={{ animationDelay: "-1.33s" }}>{"Two's complement for negatives"}</span>
      </div>
      <div className="ov405-goal">{"Goal: Hex string"}</div>
    </div>
  );
}
