export default function OverviewVisual() {
  return (
    <div className="ov393" role="img" aria-label={"UTF-8 validation"}>
      <style>{`
.ov393 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov393-title { font-weight: 600; }
.ov393-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov393-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov393-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov393-lit 4.0s infinite; }
.ov393-arr { color: var(--text-dim); }
.ov393-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov393-cap { grid-area: 1 / 1; opacity: 0; animation: ov393-cap 4.0s infinite; }
.ov393-goal { color: var(--primary); font-weight: 600; }
@keyframes ov393-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov393-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov393 .ov393-c, .ov393 .ov393-cap { animation: none; } .ov393 .ov393-cap { opacity: 0; } .ov393 .ov393-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov393-title">{"UTF-8 validation"}</div>
      <div className="ov393-board">
          <div className="ov393-row"><span className="ov393-c" style={{ animationDelay: "-3.50s" }}>{"197"}</span><span className="ov393-c" style={{ animationDelay: "-3.00s" }}>{"130"}</span><span className="ov393-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov393-caps">
        <span className="ov393-cap" style={{ animationDelay: "-0.00s" }}>{"Read leading byte count"}</span>
        <span className="ov393-cap" style={{ animationDelay: "-2.67s" }}>{"Check continuation bytes"}</span>
        <span className="ov393-cap" style={{ animationDelay: "-1.33s" }}>{"All bytes valid?"}</span>
      </div>
      <div className="ov393-goal">{"Goal: Valid UTF-8?"}</div>
    </div>
  );
}
