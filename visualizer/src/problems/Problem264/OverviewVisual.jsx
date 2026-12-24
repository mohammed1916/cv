export default function OverviewVisual() {
  return (
    <div className="ov264" role="img" aria-label={"Nth ugly number"}>
      <style>{`
.ov264 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov264-title { font-weight: 600; }
.ov264-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov264-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov264-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov264-lit 6.0s infinite; }
.ov264-arr { color: var(--text-dim); }
.ov264-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov264-cap { grid-area: 1 / 1; opacity: 0; animation: ov264-cap 6.0s infinite; }
.ov264-goal { color: var(--primary); font-weight: 600; }
@keyframes ov264-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.67% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.67%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov264-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov264 .ov264-c, .ov264 .ov264-cap { animation: none; } .ov264 .ov264-cap { opacity: 0; } .ov264 .ov264-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov264-title">{"Nth ugly number"}</div>
      <div className="ov264-board">
          <div className="ov264-row"><span className="ov264-c" style={{ animationDelay: "-5.50s" }}>{"1"}</span><span className="ov264-c" style={{ animationDelay: "-5.00s" }}>{"2"}</span><span className="ov264-c" style={{ animationDelay: "-4.50s" }}>{"3"}</span><span className="ov264-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span><span className="ov264-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov264-c" style={{ animationDelay: "-3.00s" }}>{"6"}</span><span className="ov264-c" style={{ animationDelay: "-2.50s" }}>{"8"}</span><span className="ov264-c" style={{ animationDelay: "-2.00s" }}>{"9"}</span><span className="ov264-c" style={{ animationDelay: "-1.50s" }}>{"10"}</span><span className="ov264-c" style={{ animationDelay: "-1.00s" }}>{"12"}</span></div>
      </div>
      <div className="ov264-caps">
        <span className="ov264-cap" style={{ animationDelay: "-0.00s" }}>{"Keep three pointers"}</span>
        <span className="ov264-cap" style={{ animationDelay: "-4.00s" }}>{"Multiply by 2, 3 or 5"}</span>
        <span className="ov264-cap" style={{ animationDelay: "-2.00s" }}>{"Take smallest new value"}</span>
      </div>
      <div className="ov264-goal">{"Goal: The nth ugly number"}</div>
    </div>
  );
}
