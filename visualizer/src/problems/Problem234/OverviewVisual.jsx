export default function OverviewVisual() {
  return (
    <div className="ov234" role="img" aria-label={"Palindrome linked list"}>
      <style>{`
.ov234 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov234-title { font-weight: 600; }
.ov234-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov234-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov234-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov234-lit 4.0s infinite; }
.ov234-arr { color: var(--text-dim); }
.ov234-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov234-cap { grid-area: 1 / 1; opacity: 0; animation: ov234-cap 4.0s infinite; }
.ov234-goal { color: var(--primary); font-weight: 600; }
@keyframes ov234-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov234-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov234 .ov234-c, .ov234 .ov234-cap { animation: none; } .ov234 .ov234-cap { opacity: 0; } .ov234 .ov234-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov234-title">{"Palindrome linked list"}</div>
      <div className="ov234-board">
          <div className="ov234-row"><span className="ov234-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov234-arr">{"→"}</span><span className="ov234-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov234-arr">{"→"}</span><span className="ov234-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov234-arr">{"→"}</span><span className="ov234-c" style={{ animationDelay: "-2.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov234-caps">
        <span className="ov234-cap" style={{ animationDelay: "-0.00s" }}>{"Find middle with two pointers"}</span>
        <span className="ov234-cap" style={{ animationDelay: "-2.67s" }}>{"Reverse second half"}</span>
        <span className="ov234-cap" style={{ animationDelay: "-1.33s" }}>{"Compare both halves"}</span>
      </div>
      <div className="ov234-goal">{"Goal: True if palindrome"}</div>
    </div>
  );
}
