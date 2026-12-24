export default function OverviewVisual() {
  return (
    <div className="ov301" role="img" aria-label={"Remove invalid parentheses"}>
      <style>{`
.ov301 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov301-title { font-weight: 600; }
.ov301-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov301-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov301-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov301-lit 4.5s infinite; }
.ov301-arr { color: var(--text-dim); }
.ov301-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov301-cap { grid-area: 1 / 1; opacity: 0; animation: ov301-cap 4.5s infinite; }
.ov301-goal { color: var(--primary); font-weight: 600; }
@keyframes ov301-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov301-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov301 .ov301-c, .ov301 .ov301-cap { animation: none; } .ov301 .ov301-cap { opacity: 0; } .ov301 .ov301-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov301-title">{"Remove invalid parentheses"}</div>
      <div className="ov301-board">
          <div className="ov301-row"><span className="ov301-c" style={{ animationDelay: "-4.00s" }}>{"("}</span><span className="ov301-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov301-c" style={{ animationDelay: "-3.00s" }}>{")"}</span><span className="ov301-c" style={{ animationDelay: "-2.50s" }}>{")"}</span><span className="ov301-c" style={{ animationDelay: "-2.00s" }}>{"("}</span><span className="ov301-c" style={{ animationDelay: "-1.50s" }}>{")"}</span><span className="ov301-c" style={{ animationDelay: "-1.00s" }}>{")"}</span></div>
      </div>
      <div className="ov301-caps">
        <span className="ov301-cap" style={{ animationDelay: "-0.00s" }}>{"Count extra closers"}</span>
        <span className="ov301-cap" style={{ animationDelay: "-3.00s" }}>{"Remove one bracket at a time"}</span>
        <span className="ov301-cap" style={{ animationDelay: "-1.50s" }}>{"Collect distinct valid strings"}</span>
      </div>
      <div className="ov301-goal">{"Goal: All minimal valid strings"}</div>
    </div>
  );
}
