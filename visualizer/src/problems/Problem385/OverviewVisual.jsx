export default function OverviewVisual() {
  const steps = [["[", "push list"], ["1", "number 1"], [",", "store 1 in top list"], ["[", "push list"], ["2", "number 2"], ["]", "pop, attach"]];
  return (
    <div className="ov385" role="img" aria-label="Push a new list at each open bracket, build each number digit by digit, and when a list closes, pop it and attach it to the list below">
      <style>{`
.ov385 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov385 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov385 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov385 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov385 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov385 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov385 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov385-hl 6s infinite; }
.ov385 .k0 { animation-delay: 0s; } .ov385 .k1 { animation-delay: 2s; } .ov385 .k2 { animation-delay: 4s; }
.ov385 .mv { fill: var(--primary); animation: ov385-hl 6s infinite; opacity: 0.35; }
.ov385-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov385-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov385-cap 6s infinite; }
.ov385-cap.k1 { animation-delay: 2s; } .ov385-cap.k2 { animation-delay: 4s; }
.ov385-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov385-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov385-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov385 .hl, .ov385 .mv, .ov385-cap { animation: none; }
  .ov385 .hl, .ov385 .mv { opacity: 1; }
  .ov385-caps { display: flex; flex-direction: column; }
  .ov385-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {steps.map((s, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, Math.floor(i / 2))} x={10 + i * 60} y="20" width="52" height="34" rx="6" /><text className="tx" x={36 + i * 60} y="42">{s[0]}</text><text className="dm" x={36 + i * 60} y="72">{s[1]}</text></g>)}
        <text className="dm" x="190" y="110">"[1,[2]]" becomes a list holding 1 and a nested list holding 2</text>
      </svg>
      <div className="ov385-caps">
        <span className="ov385-cap">An opening bracket pushes a new list onto the stack</span>
        <span className="ov385-cap k1">Digits build the number; a comma stores the finished number in the list on top</span>
        <span className="ov385-cap k2">A closing bracket pops the list and attaches it to the one below</span>
      </div>
      <div className="ov385-goal">Goal: parse a nested list string into integers and lists</div>
    </div>
  );
}
