export default function OverviewVisual() {
  return (
    <div className="ov316" role="img" aria-label={"Smallest unique subsequence"}>
      <style>{`
.ov316 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov316-title { font-weight: 600; }
.ov316-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov316-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov316-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov316-lit 4.0s infinite; }
.ov316-arr { color: var(--text-dim); }
.ov316-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov316-cap { grid-area: 1 / 1; opacity: 0; animation: ov316-cap 4.0s infinite; }
.ov316-goal { color: var(--primary); font-weight: 600; }
@keyframes ov316-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov316-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov316 .ov316-c, .ov316 .ov316-cap { animation: none; } .ov316 .ov316-cap { opacity: 0; } .ov316 .ov316-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov316-title">{"Smallest unique subsequence"}</div>
      <div className="ov316-board">
          <div className="ov316-row"><span className="ov316-c" style={{ animationDelay: "-3.50s" }}>{"b"}</span><span className="ov316-c" style={{ animationDelay: "-3.00s" }}>{"c"}</span><span className="ov316-c" style={{ animationDelay: "-2.50s" }}>{"a"}</span><span className="ov316-c" style={{ animationDelay: "-2.00s" }}>{"c"}</span></div>
      </div>
      <div className="ov316-caps">
        <span className="ov316-cap" style={{ animationDelay: "-0.00s" }}>{"Count remaining letters"}</span>
        <span className="ov316-cap" style={{ animationDelay: "-2.67s" }}>{"Pop larger letters that return later"}</span>
        <span className="ov316-cap" style={{ animationDelay: "-1.33s" }}>{"Keep smallest order"}</span>
      </div>
      <div className="ov316-goal">{"Goal: Smallest unique subsequence"}</div>
    </div>
  );
}
