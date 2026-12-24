export default function OverviewVisual() {
  return (
    <div className="ov220" role="img" aria-label={"Close values, close indices"}>
      <style>{`
.ov220 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov220-title { font-weight: 600; }
.ov220-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov220-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov220-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov220-lit 4.0s infinite; }
.ov220-arr { color: var(--text-dim); }
.ov220-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov220-cap { grid-area: 1 / 1; opacity: 0; animation: ov220-cap 4.0s infinite; }
.ov220-goal { color: var(--primary); font-weight: 600; }
@keyframes ov220-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov220-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov220 .ov220-c, .ov220 .ov220-cap { animation: none; } .ov220 .ov220-cap { opacity: 0; } .ov220 .ov220-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov220-title">{"Close values, close indices"}</div>
      <div className="ov220-board">
          <div className="ov220-row"><span className="ov220-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov220-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov220-c" style={{ animationDelay: "-2.50s" }}>{"9"}</span><span className="ov220-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov220-caps">
        <span className="ov220-cap" style={{ animationDelay: "-0.00s" }}>{"Window of k indices"}</span>
        <span className="ov220-cap" style={{ animationDelay: "-2.67s" }}>{"Check values within t"}</span>
        <span className="ov220-cap" style={{ animationDelay: "-1.33s" }}>{"Bucket values by width t"}</span>
      </div>
      <div className="ov220-goal">{"Goal: True or false"}</div>
    </div>
  );
}
