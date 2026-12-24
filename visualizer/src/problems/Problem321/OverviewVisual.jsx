export default function OverviewVisual() {
  return (
    <div className="ov321" role="img" aria-label={"Largest number from two lists"}>
      <style>{`
.ov321 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov321-title { font-weight: 600; }
.ov321-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov321-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov321-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov321-lit 5.5s infinite; }
.ov321-arr { color: var(--text-dim); }
.ov321-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov321-cap { grid-area: 1 / 1; opacity: 0; animation: ov321-cap 5.5s infinite; }
.ov321-goal { color: var(--primary); font-weight: 600; }
@keyframes ov321-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov321-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov321 .ov321-c, .ov321 .ov321-cap { animation: none; } .ov321 .ov321-cap { opacity: 0; } .ov321 .ov321-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov321-title">{"Largest number from two lists"}</div>
      <div className="ov321-board">
          <div className="ov321-row"><span className="ov321-c" style={{ animationDelay: "-5.00s" }}>{"3"}</span><span className="ov321-c" style={{ animationDelay: "-4.50s" }}>{"4"}</span><span className="ov321-c" style={{ animationDelay: "-4.00s" }}>{"6"}</span><span className="ov321-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span></div>
          <div className="ov321-row"><span className="ov321-c" style={{ animationDelay: "-3.00s" }}>{"9"}</span><span className="ov321-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov321-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov321-c" style={{ animationDelay: "-1.50s" }}>{"5"}</span><span className="ov321-c" style={{ animationDelay: "-1.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov321-caps">
        <span className="ov321-cap" style={{ animationDelay: "-0.00s" }}>{"Take best from each list"}</span>
        <span className="ov321-cap" style={{ animationDelay: "-3.67s" }}>{"Merge the picks in order"}</span>
        <span className="ov321-cap" style={{ animationDelay: "-1.83s" }}>{"Keep largest result"}</span>
      </div>
      <div className="ov321-goal">{"Goal: Largest k-digit number"}</div>
    </div>
  );
}
