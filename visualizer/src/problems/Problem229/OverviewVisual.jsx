export default function OverviewVisual() {
  return (
    <div className="ov229" role="img" aria-label={"Values above one third"}>
      <style>{`
.ov229 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov229-title { font-weight: 600; }
.ov229-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov229-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov229-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov229-lit 4.0s infinite; }
.ov229-arr { color: var(--text-dim); }
.ov229-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov229-cap { grid-area: 1 / 1; opacity: 0; animation: ov229-cap 4.0s infinite; }
.ov229-goal { color: var(--primary); font-weight: 600; }
@keyframes ov229-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov229-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov229 .ov229-c, .ov229 .ov229-cap { animation: none; } .ov229 .ov229-cap { opacity: 0; } .ov229 .ov229-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov229-title">{"Values above one third"}</div>
      <div className="ov229-board">
          <div className="ov229-row"><span className="ov229-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov229-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov229-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov229-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span><span className="ov229-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov229-c" style={{ animationDelay: "-1.00s" }}>{"2"}</span></div>
      </div>
      <div className="ov229-caps">
        <span className="ov229-cap" style={{ animationDelay: "-0.00s" }}>{"Keep two candidates and counts"}</span>
        <span className="ov229-cap" style={{ animationDelay: "-2.67s" }}>{"Vote out mismatches"}</span>
        <span className="ov229-cap" style={{ animationDelay: "-1.33s" }}>{"Verify candidates by counting"}</span>
      </div>
      <div className="ov229-goal">{"Goal: Values above n/3"}</div>
    </div>
  );
}
