export default function OverviewVisual() {
  return (
    <div className="ov267" role="img" aria-label={"All palindrome arrangements"}>
      <style>{`
.ov267 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov267-title { font-weight: 600; }
.ov267-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov267-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov267-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov267-lit 4.0s infinite; }
.ov267-arr { color: var(--text-dim); }
.ov267-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov267-cap { grid-area: 1 / 1; opacity: 0; animation: ov267-cap 4.0s infinite; }
.ov267-goal { color: var(--primary); font-weight: 600; }
@keyframes ov267-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov267-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov267 .ov267-c, .ov267 .ov267-cap { animation: none; } .ov267 .ov267-cap { opacity: 0; } .ov267 .ov267-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov267-title">{"All palindrome arrangements"}</div>
      <div className="ov267-board">
          <div className="ov267-row"><span className="ov267-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov267-c" style={{ animationDelay: "-3.00s" }}>{"a"}</span><span className="ov267-c" style={{ animationDelay: "-2.50s" }}>{"b"}</span><span className="ov267-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span></div>
      </div>
      <div className="ov267-caps">
        <span className="ov267-cap" style={{ animationDelay: "-0.00s" }}>{"Take half of counts"}</span>
        <span className="ov267-cap" style={{ animationDelay: "-2.67s" }}>{"Place letters at both ends"}</span>
        <span className="ov267-cap" style={{ animationDelay: "-1.33s" }}>{"Recurse inward"}</span>
      </div>
      <div className="ov267-goal">{"Goal: All palindrome arrangements"}</div>
    </div>
  );
}
