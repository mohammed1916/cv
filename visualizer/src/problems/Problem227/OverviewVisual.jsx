export default function OverviewVisual() {
  const tokens = ["3", "+", "2", "*", "2"];
  return (
    <div className="ov227" role="img" aria-label="Read 3+2*2: a multiply binds first, so 2*2 is folded before adding it to the stack top">
      <style>{`
.ov227 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov227 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov227 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov227 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov227 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov227 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov227 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov227-hl 6s infinite; }
.ov227 .k0 { animation-delay: 0s; } .ov227 .k1 { animation-delay: 2s; } .ov227 .k2 { animation-delay: 4s; }
.ov227 .mv { fill: var(--primary); animation: ov227-hl 6s infinite; opacity: 0.35; }
.ov227-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov227-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov227-cap 6s infinite; }
.ov227-cap.k1 { animation-delay: 2s; } .ov227-cap.k2 { animation-delay: 4s; }
.ov227-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov227-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov227-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov227 .hl, .ov227 .mv, .ov227-cap { animation: none; }
  .ov227 .hl, .ov227 .mv { opacity: 1; }
  .ov227-caps { display: flex; flex-direction: column; }
  .ov227-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {tokens.map((t, i) => <g key={i}><rect className="bx" x={8 + i * 46} y="8" width="38" height="32" rx="6" /><text className="tx" x={27 + i * 46} y="30">{t}</text></g>)}
        <rect className="hl k0" x="20" y="70" width="80" height="50" rx="8" />
        <text className="tx" x="60" y="100">3</text>
        <rect className="hl k1" x="20" y="70" width="80" height="50" rx="8" />
        <rect className="hl k2" x="110" y="70" width="80" height="50" rx="8" />
        <text className="tx" x="150" y="100">4</text>
        <text className="dm" x="270" y="100">sum = 3 + 4 = 7</text>
      </svg>
      <div className="ov227-caps">
        <span className="ov227-cap">Push 3 onto the stack</span>
        <span className="ov227-cap k1">"+ 2" pushes 2; "* 2" pops 2 and pushes 2 * 2 = 4 (multiply first)</span>
        <span className="ov227-cap k2">Add the stack: 3 + 4 = 7</span>
      </div>
      <div className="ov227-goal">Goal: evaluate with + - * / by deferring terms on a stack</div>
    </div>
  );
}
