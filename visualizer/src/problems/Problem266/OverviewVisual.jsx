export default function OverviewVisual() {
  return (
    <div className="ov266" role="img" aria-label={"Can letters form a palindrome"}>
      <style>{`
.ov266 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov266-title { font-weight: 600; }
.ov266-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov266-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov266-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov266-lit 4.0s infinite; }
.ov266-arr { color: var(--text-dim); }
.ov266-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov266-cap { grid-area: 1 / 1; opacity: 0; animation: ov266-cap 4.0s infinite; }
.ov266-goal { color: var(--primary); font-weight: 600; }
@keyframes ov266-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov266-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov266 .ov266-c, .ov266 .ov266-cap { animation: none; } .ov266 .ov266-cap { opacity: 0; } .ov266 .ov266-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov266-title">{"Can letters form a palindrome"}</div>
      <div className="ov266-board">
          <div className="ov266-row"><span className="ov266-c" style={{ animationDelay: "-3.50s" }}>{"a"}</span><span className="ov266-c" style={{ animationDelay: "-3.00s" }}>{"a"}</span><span className="ov266-c" style={{ animationDelay: "-2.50s" }}>{"b"}</span><span className="ov266-c" style={{ animationDelay: "-2.00s" }}>{"b"}</span><span className="ov266-c" style={{ animationDelay: "-1.50s" }}>{"c"}</span></div>
      </div>
      <div className="ov266-caps">
        <span className="ov266-cap" style={{ animationDelay: "-0.00s" }}>{"Count each letter"}</span>
        <span className="ov266-cap" style={{ animationDelay: "-2.67s" }}>{"Count odd counts"}</span>
        <span className="ov266-cap" style={{ animationDelay: "-1.33s" }}>{"At most one odd"}</span>
      </div>
      <div className="ov266-goal">{"Goal: True or false"}</div>
    </div>
  );
}
