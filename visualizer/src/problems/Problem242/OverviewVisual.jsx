export default function OverviewVisual() {
  return (
    <div className="ov242" role="img" aria-label={"Anagram check"}>
      <style>{`
.ov242 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov242-title { font-weight: 600; }
.ov242-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov242-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov242-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov242-lit 8.0s infinite; }
.ov242-arr { color: var(--text-dim); }
.ov242-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov242-cap { grid-area: 1 / 1; opacity: 0; animation: ov242-cap 8.0s infinite; }
.ov242-goal { color: var(--primary); font-weight: 600; }
@keyframes ov242-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov242-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov242 .ov242-c, .ov242 .ov242-cap { animation: none; } .ov242 .ov242-cap { opacity: 0; } .ov242 .ov242-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov242-title">{"Anagram check"}</div>
      <div className="ov242-board">
          <div className="ov242-row"><span className="ov242-c" style={{ animationDelay: "-7.50s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-7.00s" }}>{"n"}</span><span className="ov242-c" style={{ animationDelay: "-6.50s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-6.00s" }}>{"g"}</span><span className="ov242-c" style={{ animationDelay: "-5.50s" }}>{"r"}</span><span className="ov242-c" style={{ animationDelay: "-5.00s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-4.50s" }}>{"m"}</span></div>
          <div className="ov242-row"><span className="ov242-c" style={{ animationDelay: "-4.00s" }}>{"n"}</span><span className="ov242-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-3.00s" }}>{"g"}</span><span className="ov242-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-2.00s" }}>{"r"}</span><span className="ov242-c" style={{ animationDelay: "-1.50s" }}>{"a"}</span><span className="ov242-c" style={{ animationDelay: "-1.00s" }}>{"m"}</span></div>
      </div>
      <div className="ov242-caps">
        <span className="ov242-cap" style={{ animationDelay: "-0.00s" }}>{"Count letters of s"}</span>
        <span className="ov242-cap" style={{ animationDelay: "-5.33s" }}>{"Subtract counts for t"}</span>
        <span className="ov242-cap" style={{ animationDelay: "-2.67s" }}>{"All zero means anagram"}</span>
      </div>
      <div className="ov242-goal">{"Goal: True or false"}</div>
    </div>
  );
}
