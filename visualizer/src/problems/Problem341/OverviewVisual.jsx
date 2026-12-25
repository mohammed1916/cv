export default function OverviewVisual() {
  return (
    <div className="ov341" role="img" aria-label="Store the items on a stack in reverse; hasNext opens nested lists on top until a plain integer is exposed, and next pops it">
      <style>{`
.ov341 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov341 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov341 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov341 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov341 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov341 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov341 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov341-hl 6s infinite; }
.ov341 .k0 { animation-delay: 0s; } .ov341 .k1 { animation-delay: 2s; } .ov341 .k2 { animation-delay: 4s; }
.ov341 .mv { fill: var(--primary); animation: ov341-hl 6s infinite; opacity: 0.35; }
.ov341-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov341-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov341-cap 6s infinite; }
.ov341-cap.k1 { animation-delay: 2s; } .ov341-cap.k2 { animation-delay: 4s; }
.ov341-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov341-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov341-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov341 .hl, .ov341 .mv, .ov341-cap { animation: none; }
  .ov341 .hl, .ov341 .mv { opacity: 1; }
  .ov341-caps { display: flex; flex-direction: column; }
  .ov341-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {[0, 1, 2].map(i => <rect key={i} className={"bx hl k" + i} x={20 + i * 60} y="20" width="50" height="34" rx="6" />)}
        <text className="tx" x="45" y="42">[1,1]</text>
        <text className="tx" x="105" y="42">2</text>
        <text className="tx" x="165" y="42">[1,1]</text>
        <text className="dm" x="190" y="92">top of stack is the first item, opened when needed</text>
        <text className="dm" x="190" y="112">order returned: 1, 1, 2, 1, 1</text>
      </svg>
      <div className="ov341-caps">
        <span className="ov341-cap">hasNext() sees a list on top and opens it: the first 1 is exposed</span>
        <span className="ov341-cap k1">next() pops that 1; the second 1 is exposed and popped next</span>
        <span className="ov341-cap k2">After the first list, the integer 2 comes next, then the last list</span>
      </div>
      <div className="ov341-goal">Goal: iterate a nested list lazily, one integer at a time</div>
    </div>
  );
}
