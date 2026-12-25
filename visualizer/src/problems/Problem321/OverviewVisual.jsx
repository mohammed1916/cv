export default function OverviewVisual() {
  const a = [3, 4, 6, 5];
  const b = [9, 1, 2, 5, 8, 3];
  return (
    <div className="ov321" role="img" aria-label="Split the k picks between the two arrays; from each array keep its largest subsequence with a stack, then merge the two picks greedily">
      <style>{`
.ov321 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov321 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov321 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov321 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov321 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov321 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov321 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov321-hl 6s infinite; }
.ov321 .k0 { animation-delay: 0s; } .ov321 .k1 { animation-delay: 2s; } .ov321 .k2 { animation-delay: 4s; }
.ov321 .mv { fill: var(--primary); animation: ov321-hl 6s infinite; opacity: 0.35; }
.ov321-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov321-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov321-cap 6s infinite; }
.ov321-cap.k1 { animation-delay: 2s; } .ov321-cap.k2 { animation-delay: 4s; }
.ov321-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov321-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov321-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov321 .hl, .ov321 .mv, .ov321-cap { animation: none; }
  .ov321 .hl, .ov321 .mv { opacity: 1; }
  .ov321-caps { display: flex; flex-direction: column; }
  .ov321-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {a.map((v, i) => <g key={"a" + i}><rect className="bx hl k0" x={10 + i * 46} y="8" width="38" height="30" rx="6" /><text className="tx" x={29 + i * 46} y="29">{v}</text></g>)}
        {b.map((v, i) => <g key={"b" + i}><rect className="bx hl k1" x={10 + i * 46} y="60" width="38" height="30" rx="6" /><text className="tx" x={29 + i * 46} y="81">{v}</text></g>)}
        <rect className="hl k2" x="10" y="108" width="360" height="30" rx="8" />
        <text className="tx" x="190" y="128">merge picks: 9 8 6 5 3</text>
      </svg>
      <div className="ov321-caps">
        <span className="ov321-cap">From the first array, the best subsequence of length 2 is 6, 5 (stack keeps large digits)</span>
        <span className="ov321-cap k1">From the second array, the best length 3 is 9, 8, 3 (stack pops smaller digits)</span>
        <span className="ov321-cap k2">Merge the two picks by always taking the larger next digit: 9 8 6 5 3</span>
      </div>
      <div className="ov321-goal">Goal: the largest number of length k from digits of two arrays</div>
    </div>
  );
}
