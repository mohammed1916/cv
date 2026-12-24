export default function OverviewVisual() {
  return (
    <div className="ov331" role="img" aria-label={"Valid preorder with nulls"}>
      <style>{`
.ov331 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov331-title { font-weight: 600; }
.ov331-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov331-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov331-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov331-lit 7.5s infinite; }
.ov331-arr { color: var(--text-dim); }
.ov331-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov331-cap { grid-area: 1 / 1; opacity: 0; animation: ov331-cap 7.5s infinite; }
.ov331-goal { color: var(--primary); font-weight: 600; }
@keyframes ov331-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.33% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.33%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov331-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov331 .ov331-c, .ov331 .ov331-cap { animation: none; } .ov331 .ov331-cap { opacity: 0; } .ov331 .ov331-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov331-title">{"Valid preorder with nulls"}</div>
      <div className="ov331-board">
          <div className="ov331-row"><span className="ov331-c" style={{ animationDelay: "-7.00s" }}>{"9"}</span><span className="ov331-c" style={{ animationDelay: "-6.50s" }}>{"3"}</span><span className="ov331-c" style={{ animationDelay: "-6.00s" }}>{"4"}</span><span className="ov331-c" style={{ animationDelay: "-5.50s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-5.00s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov331-c" style={{ animationDelay: "-4.00s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-3.50s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov331-c" style={{ animationDelay: "-2.50s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-2.00s" }}>{"6"}</span><span className="ov331-c" style={{ animationDelay: "-1.50s" }}>{"#"}</span><span className="ov331-c" style={{ animationDelay: "-1.00s" }}>{"#"}</span></div>
      </div>
      <div className="ov331-caps">
        <span className="ov331-cap" style={{ animationDelay: "-0.00s" }}>{"Each node uses one slot"}</span>
        <span className="ov331-cap" style={{ animationDelay: "-5.00s" }}>{"Non-null adds two slots"}</span>
        <span className="ov331-cap" style={{ animationDelay: "-2.50s" }}>{"Balance must end at zero"}</span>
      </div>
      <div className="ov331-goal">{"Goal: Valid complete tree?"}</div>
    </div>
  );
}
