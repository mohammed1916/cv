export default function OverviewVisual() {
  return (
    <div className="ov415" role="img" aria-label={"Add two digit strings"}>
      <style>{`
.ov415 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov415-title { font-weight: 600; }
.ov415-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov415-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov415-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov415-lit 4.0s infinite; }
.ov415-arr { color: var(--text-dim); }
.ov415-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov415-cap { grid-area: 1 / 1; opacity: 0; animation: ov415-cap 4.0s infinite; }
.ov415-goal { color: var(--primary); font-weight: 600; }
@keyframes ov415-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov415-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov415 .ov415-c, .ov415 .ov415-cap { animation: none; } .ov415 .ov415-cap { opacity: 0; } .ov415 .ov415-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov415-title">{"Add two digit strings"}</div>
      <div className="ov415-board">
          <div className="ov415-row"><span className="ov415-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov415-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov415-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span></div>
          <div className="ov415-row"><span className="ov415-c" style={{ animationDelay: "-2.00s" }}>{"4"}</span><span className="ov415-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov415-c" style={{ animationDelay: "-1.00s" }}>{"6"}</span></div>
      </div>
      <div className="ov415-caps">
        <span className="ov415-cap" style={{ animationDelay: "-0.00s" }}>{"Start at right ends"}</span>
        <span className="ov415-cap" style={{ animationDelay: "-2.67s" }}>{"Add digit pairs with carry"}</span>
        <span className="ov415-cap" style={{ animationDelay: "-1.33s" }}>{"Build reversed sum"}</span>
      </div>
      <div className="ov415-goal">{"Goal: Sum as string"}</div>
    </div>
  );
}
