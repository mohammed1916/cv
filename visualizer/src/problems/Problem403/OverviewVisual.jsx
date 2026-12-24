export default function OverviewVisual() {
  return (
    <div className="ov403" role="img" aria-label={"Frog jump reachability"}>
      <style>{`
.ov403 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov403-title { font-weight: 600; }
.ov403-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov403-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov403-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov403-lit 5.0s infinite; }
.ov403-arr { color: var(--text-dim); }
.ov403-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov403-cap { grid-area: 1 / 1; opacity: 0; animation: ov403-cap 5.0s infinite; }
.ov403-goal { color: var(--primary); font-weight: 600; }
@keyframes ov403-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov403-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov403 .ov403-c, .ov403 .ov403-cap { animation: none; } .ov403 .ov403-cap { opacity: 0; } .ov403 .ov403-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov403-title">{"Frog jump reachability"}</div>
      <div className="ov403-board">
          <div className="ov403-row"><span className="ov403-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov403-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span><span className="ov403-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov403-c" style={{ animationDelay: "-3.00s" }}>{"5"}</span><span className="ov403-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov403-c" style={{ animationDelay: "-2.00s" }}>{"8"}</span><span className="ov403-c" style={{ animationDelay: "-1.50s" }}>{"12"}</span><span className="ov403-c" style={{ animationDelay: "-1.00s" }}>{"17"}</span></div>
      </div>
      <div className="ov403-caps">
        <span className="ov403-cap" style={{ animationDelay: "-0.00s" }}>{"Track jump size per stone"}</span>
        <span className="ov403-cap" style={{ animationDelay: "-3.33s" }}>{"Try size minus one, same, plus one"}</span>
        <span className="ov403-cap" style={{ animationDelay: "-1.67s" }}>{"Reach last stone?"}</span>
      </div>
      <div className="ov403-goal">{"Goal: Can reach last stone?"}</div>
    </div>
  );
}
