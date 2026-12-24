export default function OverviewVisual() {
  return (
    <div className="ov419" role="img" aria-label={"Count battleships"}>
      <style>{`
.ov419 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov419-title { font-weight: 600; }
.ov419-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov419-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov419-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov419-lit 7.0s infinite; }
.ov419-arr { color: var(--text-dim); }
.ov419-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov419-cap { grid-area: 1 / 1; opacity: 0; animation: ov419-cap 7.0s infinite; }
.ov419-goal { color: var(--primary); font-weight: 600; }
@keyframes ov419-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.71% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.71%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov419-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov419 .ov419-c, .ov419 .ov419-cap { animation: none; } .ov419 .ov419-cap { opacity: 0; } .ov419 .ov419-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov419-title">{"Count battleships"}</div>
      <div className="ov419-board">
          <div className="ov419-row"><span className="ov419-c" style={{ animationDelay: "-6.50s" }}>{"X"}</span><span className="ov419-c" style={{ animationDelay: "-6.00s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-5.50s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-5.00s" }}>{"X"}</span></div>
          <div className="ov419-row"><span className="ov419-c" style={{ animationDelay: "-4.50s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-4.00s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-3.50s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-3.00s" }}>{"X"}</span></div>
          <div className="ov419-row"><span className="ov419-c" style={{ animationDelay: "-2.50s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-2.00s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-1.50s" }}>{"."}</span><span className="ov419-c" style={{ animationDelay: "-1.00s" }}>{"X"}</span></div>
      </div>
      <div className="ov419-caps">
        <span className="ov419-cap" style={{ animationDelay: "-0.00s" }}>{"Scan for ship starts"}</span>
        <span className="ov419-cap" style={{ animationDelay: "-4.67s" }}>{"Skip continuation cells"}</span>
        <span className="ov419-cap" style={{ animationDelay: "-2.33s" }}>{"Count separate ships"}</span>
      </div>
      <div className="ov419-goal">{"Goal: Count of ships"}</div>
    </div>
  );
}
