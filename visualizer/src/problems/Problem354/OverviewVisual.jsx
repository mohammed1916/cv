export default function OverviewVisual() {
  return (
    <div className="ov354" role="img" aria-label={"Russian doll envelopes"}>
      <style>{`
.ov354 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov354-title { font-weight: 600; }
.ov354-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov354-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov354-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov354-lit 5.0s infinite; }
.ov354-arr { color: var(--text-dim); }
.ov354-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov354-cap { grid-area: 1 / 1; opacity: 0; animation: ov354-cap 5.0s infinite; }
.ov354-goal { color: var(--primary); font-weight: 600; }
@keyframes ov354-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov354-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov354 .ov354-c, .ov354 .ov354-cap { animation: none; } .ov354 .ov354-cap { opacity: 0; } .ov354 .ov354-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov354-title">{"Russian doll envelopes"}</div>
      <div className="ov354-board">
          <div className="ov354-row"><span className="ov354-c" style={{ animationDelay: "-4.50s" }}>{"5"}</span><span className="ov354-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span></div>
          <div className="ov354-row"><span className="ov354-c" style={{ animationDelay: "-3.50s" }}>{"6"}</span><span className="ov354-c" style={{ animationDelay: "-3.00s" }}>{"4"}</span></div>
          <div className="ov354-row"><span className="ov354-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov354-c" style={{ animationDelay: "-2.00s" }}>{"7"}</span></div>
          <div className="ov354-row"><span className="ov354-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov354-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov354-caps">
        <span className="ov354-cap" style={{ animationDelay: "-0.00s" }}>{"Sort by width then height"}</span>
        <span className="ov354-cap" style={{ animationDelay: "-3.33s" }}>{"Find increasing heights"}</span>
        <span className="ov354-cap" style={{ animationDelay: "-1.67s" }}>{"Longest chain is answer"}</span>
      </div>
      <div className="ov354-goal">{"Goal: Longest nested chain"}</div>
    </div>
  );
}
