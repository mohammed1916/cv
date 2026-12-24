export default function OverviewVisual() {
  return (
    <div className="ov271" role="img" aria-label={"Encode and decode strings"}>
      <style>{`
.ov271 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov271-title { font-weight: 600; }
.ov271-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov271-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov271-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov271-lit 4.0s infinite; }
.ov271-arr { color: var(--text-dim); }
.ov271-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov271-cap { grid-area: 1 / 1; opacity: 0; animation: ov271-cap 4.0s infinite; }
.ov271-goal { color: var(--primary); font-weight: 600; }
@keyframes ov271-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov271-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov271 .ov271-c, .ov271 .ov271-cap { animation: none; } .ov271 .ov271-cap { opacity: 0; } .ov271 .ov271-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov271-title">{"Encode and decode strings"}</div>
      <div className="ov271-board">
          <div className="ov271-row"><span className="ov271-c" style={{ animationDelay: "-3.50s" }}>{"4#abcd"}</span><span className="ov271-c" style={{ animationDelay: "-3.00s" }}>{"0#"}</span><span className="ov271-c" style={{ animationDelay: "-2.50s" }}>{"2#hi"}</span></div>
      </div>
      <div className="ov271-caps">
        <span className="ov271-cap" style={{ animationDelay: "-0.00s" }}>{"Write length first"}</span>
        <span className="ov271-cap" style={{ animationDelay: "-2.67s" }}>{"Add delimiter"}</span>
        <span className="ov271-cap" style={{ animationDelay: "-1.33s" }}>{"Read exact count back"}</span>
      </div>
      <div className="ov271-goal">{"Goal: Lossless round trip"}</div>
    </div>
  );
}
