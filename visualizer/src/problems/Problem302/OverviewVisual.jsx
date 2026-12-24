export default function OverviewVisual() {
  return (
    <div className="ov302" role="img" aria-label={"Smallest box around black pixels"}>
      <style>{`
.ov302 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov302-title { font-weight: 600; }
.ov302-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov302-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov302-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov302-lit 9.0s infinite; }
.ov302-arr { color: var(--text-dim); }
.ov302-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov302-cap { grid-area: 1 / 1; opacity: 0; animation: ov302-cap 9.0s infinite; }
.ov302-goal { color: var(--primary); font-weight: 600; }
@keyframes ov302-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 4.44% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.44%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov302-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov302 .ov302-c, .ov302 .ov302-cap { animation: none; } .ov302 .ov302-cap { opacity: 0; } .ov302 .ov302-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov302-title">{"Smallest box around black pixels"}</div>
      <div className="ov302-board">
          <div className="ov302-row"><span className="ov302-c" style={{ animationDelay: "-8.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-8.00s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-7.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-7.00s" }}>{"0"}</span></div>
          <div className="ov302-row"><span className="ov302-c" style={{ animationDelay: "-6.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-6.00s" }}>{"1"}</span><span className="ov302-c" style={{ animationDelay: "-5.50s" }}>{"1"}</span><span className="ov302-c" style={{ animationDelay: "-5.00s" }}>{"0"}</span></div>
          <div className="ov302-row"><span className="ov302-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span><span className="ov302-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span></div>
          <div className="ov302-row"><span className="ov302-c" style={{ animationDelay: "-2.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov302-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov302-caps">
        <span className="ov302-cap" style={{ animationDelay: "-0.00s" }}>{"Find top and bottom rows"}</span>
        <span className="ov302-cap" style={{ animationDelay: "-6.00s" }}>{"Find left and right columns"}</span>
        <span className="ov302-cap" style={{ animationDelay: "-3.00s" }}>{"Multiply height and width"}</span>
      </div>
      <div className="ov302-goal">{"Goal: Area of black box"}</div>
    </div>
  );
}
