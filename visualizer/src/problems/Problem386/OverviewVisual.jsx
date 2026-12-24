export default function OverviewVisual() {
  return (
    <div className="ov386" role="img" aria-label={"Lexicographic numbers"}>
      <style>{`
.ov386 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov386-title { font-weight: 600; }
.ov386-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov386-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov386-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov386-lit 4.0s infinite; }
.ov386-arr { color: var(--text-dim); }
.ov386-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov386-cap { grid-area: 1 / 1; opacity: 0; animation: ov386-cap 4.0s infinite; }
.ov386-goal { color: var(--primary); font-weight: 600; }
@keyframes ov386-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov386-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov386 .ov386-c, .ov386 .ov386-cap { animation: none; } .ov386 .ov386-cap { opacity: 0; } .ov386 .ov386-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov386-title">{"Lexicographic numbers"}</div>
      <div className="ov386-board">
          <div className="ov386-row"><span className="ov386-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov386-c" style={{ animationDelay: "-3.00s" }}>{"10"}</span><span className="ov386-c" style={{ animationDelay: "-2.50s" }}>{"11"}</span><span className="ov386-c" style={{ animationDelay: "-2.00s" }}>{"12"}</span><span className="ov386-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span><span className="ov386-c" style={{ animationDelay: "-1.00s" }}>{"3"}</span></div>
      </div>
      <div className="ov386-caps">
        <span className="ov386-cap" style={{ animationDelay: "-0.00s" }}>{"Walk prefix tree"}</span>
        <span className="ov386-cap" style={{ animationDelay: "-2.67s" }}>{"Go deeper by appending digit"}</span>
        <span className="ov386-cap" style={{ animationDelay: "-1.33s" }}>{"Step to next sibling"}</span>
      </div>
      <div className="ov386-goal">{"Goal: Dictionary-ordered numbers"}</div>
    </div>
  );
}
