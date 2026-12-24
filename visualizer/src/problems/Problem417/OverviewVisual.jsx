export default function OverviewVisual() {
  return (
    <div className="ov417" role="img" aria-label={"Water to both oceans"}>
      <style>{`
.ov417 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov417-title { font-weight: 600; }
.ov417-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov417-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov417-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov417-lit 9.0s infinite; }
.ov417-arr { color: var(--text-dim); }
.ov417-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov417-cap { grid-area: 1 / 1; opacity: 0; animation: ov417-cap 9.0s infinite; }
.ov417-goal { color: var(--primary); font-weight: 600; }
@keyframes ov417-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 4.44% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.44%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov417-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov417 .ov417-c, .ov417 .ov417-cap { animation: none; } .ov417 .ov417-cap { opacity: 0; } .ov417 .ov417-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov417-title">{"Water to both oceans"}</div>
      <div className="ov417-board">
          <div className="ov417-row"><span className="ov417-c" style={{ animationDelay: "-8.50s" }}>{"1"}</span><span className="ov417-c" style={{ animationDelay: "-8.00s" }}>{"2"}</span><span className="ov417-c" style={{ animationDelay: "-7.50s" }}>{"2"}</span><span className="ov417-c" style={{ animationDelay: "-7.00s" }}>{"3"}</span></div>
          <div className="ov417-row"><span className="ov417-c" style={{ animationDelay: "-6.50s" }}>{"3"}</span><span className="ov417-c" style={{ animationDelay: "-6.00s" }}>{"2"}</span><span className="ov417-c" style={{ animationDelay: "-5.50s" }}>{"3"}</span><span className="ov417-c" style={{ animationDelay: "-5.00s" }}>{"4"}</span></div>
          <div className="ov417-row"><span className="ov417-c" style={{ animationDelay: "-4.50s" }}>{"2"}</span><span className="ov417-c" style={{ animationDelay: "-4.00s" }}>{"4"}</span><span className="ov417-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov417-c" style={{ animationDelay: "-3.00s" }}>{"3"}</span></div>
          <div className="ov417-row"><span className="ov417-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov417-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov417-c" style={{ animationDelay: "-1.50s" }}>{"4"}</span><span className="ov417-c" style={{ animationDelay: "-1.00s" }}>{"4"}</span></div>
      </div>
      <div className="ov417-caps">
        <span className="ov417-cap" style={{ animationDelay: "-0.00s" }}>{"Flood from Pacific edge"}</span>
        <span className="ov417-cap" style={{ animationDelay: "-6.00s" }}>{"Flood from Atlantic edge"}</span>
        <span className="ov417-cap" style={{ animationDelay: "-3.00s" }}>{"Keep cells reached by both"}</span>
      </div>
      <div className="ov417-goal">{"Goal: Cells draining both oceans"}</div>
    </div>
  );
}
