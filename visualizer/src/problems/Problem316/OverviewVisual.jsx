export default function OverviewVisual() {
  const s = ["b", "c", "a", "b", "c"];
  return (
    <div className="ov316" role="img" aria-label="Keep a stack of letters in order; pop a larger letter only when it appears again later, so every letter can still be placed">
      <style>{`
.ov316 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov316 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov316 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov316 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov316 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov316 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov316 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov316-hl 6s infinite; }
.ov316 .k0 { animation-delay: 0s; } .ov316 .k1 { animation-delay: 2s; } .ov316 .k2 { animation-delay: 4s; }
.ov316 .mv { fill: var(--primary); animation: ov316-hl 6s infinite; opacity: 0.35; }
.ov316-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov316-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov316-cap 6s infinite; }
.ov316-cap.k1 { animation-delay: 2s; } .ov316-cap.k2 { animation-delay: 4s; }
.ov316-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov316-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov316-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov316 .hl, .ov316 .mv, .ov316-cap { animation: none; }
  .ov316 .hl, .ov316 .mv { opacity: 1; }
  .ov316-caps { display: flex; flex-direction: column; }
  .ov316-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 140">
        {s.map((c, i) => <g key={i}><rect className={"bx" + (i === 3 ? " hl k2" : "")} x={10 + i * 66} y="8" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 66} y="31">{c}</text></g>)}
        <rect className="hl k0" x="10" y="54" width="120" height="30" rx="8" />
        <text className="tx" x="70" y="74">stack: b c a</text>
        <rect className="hl k1" x="150" y="54" width="120" height="30" rx="8" />
        <text className="tx" x="210" y="74">pop c (later c)</text>
        <text className="dm" x="190" y="124">result: a b c, each letter once and in smallest order</text>
      </svg>
      <div className="ov316-caps">
        <span className="ov316-cap">Push b, c, a; the a is smaller than the c before it, so pop the c only if c appears again later</span>
        <span className="ov316-cap k1">c appears later, so the stack keeps the order, and b is pushed again on the next read</span>
        <span className="ov316-cap k2">Final stack gives "abc": each letter once, smallest possible</span>
      </div>
      <div className="ov316-goal">Goal: the lexicographically smallest string using each letter exactly once</div>
    </div>
  );
}
