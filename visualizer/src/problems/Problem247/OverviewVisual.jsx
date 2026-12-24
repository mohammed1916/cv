export default function OverviewVisual() {
  return (
    <div className="ov247" role="img" aria-label={"Upside-down numbers of length n"}>
      <style>{`
.ov247 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov247-title { font-weight: 600; }
.ov247-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov247-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov247-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov247-lit 4.0s infinite; }
.ov247-arr { color: var(--text-dim); }
.ov247-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov247-cap { grid-area: 1 / 1; opacity: 0; animation: ov247-cap 4.0s infinite; }
.ov247-goal { color: var(--primary); font-weight: 600; }
@keyframes ov247-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov247-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov247 .ov247-c, .ov247 .ov247-cap { animation: none; } .ov247 .ov247-cap { opacity: 0; } .ov247 .ov247-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov247-title">{"Upside-down numbers of length n"}</div>
      <div className="ov247-board">
          <div className="ov247-row"><span className="ov247-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov247-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov247-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov247-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span><span className="ov247-c" style={{ animationDelay: "-1.50s" }}>{"9"}</span></div>
      </div>
      <div className="ov247-caps">
        <span className="ov247-cap" style={{ animationDelay: "-0.00s" }}>{"Choose outer pair"}</span>
        <span className="ov247-cap" style={{ animationDelay: "-2.67s" }}>{"Place mirrored digits"}</span>
        <span className="ov247-cap" style={{ animationDelay: "-1.33s" }}>{"Build from outside inward"}</span>
      </div>
      <div className="ov247-goal">{"Goal: All valid n-digit numbers"}</div>
    </div>
  );
}
