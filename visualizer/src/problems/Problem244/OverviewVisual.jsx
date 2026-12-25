export default function OverviewVisual() {
  const a = [0, 4];
  const b = [2, 5];
  return (
    <div className="ov244" role="img" aria-label="Each word keeps its sorted positions; two pointers walk the two lists, always moving the one at the smaller position">
      <style>{`
.ov244 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov244 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov244 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov244 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov244 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov244 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov244 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov244-hl 6s infinite; }
.ov244 .k0 { animation-delay: 0s; } .ov244 .k1 { animation-delay: 2s; } .ov244 .k2 { animation-delay: 4s; }
.ov244 .mv { fill: var(--primary); animation: ov244-hl 6s infinite; opacity: 0.35; }
.ov244-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov244-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov244-cap 6s infinite; }
.ov244-cap.k1 { animation-delay: 2s; } .ov244-cap.k2 { animation-delay: 4s; }
.ov244-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov244-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov244-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov244 .hl, .ov244 .mv, .ov244-cap { animation: none; }
  .ov244 .hl, .ov244 .mv { opacity: 1; }
  .ov244-caps { display: flex; flex-direction: column; }
  .ov244-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        <text className="dm" x="16" y="40">a</text>
        <line className="ln" x1="30" y1="40" x2="350" y2="40" />
        {a.map(p => <circle key={"a" + p} className="bx" cx={40 + p * 40} cy="40" r="12" />)}
        <text className="dm" x="16" y="110">b</text>
        <line className="ln" x1="30" y1="110" x2="350" y2="110" />
        {b.map(p => <circle key={"b" + p} className="bx" cx={40 + p * 40} cy="110" r="12" />)}
        <rect className="hl k0" x="28" y="24" width="24" height="32" rx="6" />
        <rect className="hl k1" x="28" y="94" width="24" height="32" rx="6" />
        <rect className="hl k2" x="188" y="94" width="24" height="32" rx="6" />
        <text className="dm" x="190" y="150">best gap 1 when a at 4 meets b at 5</text>
      </svg>
      <div className="ov244-caps">
        <span className="ov244-cap">Compare a at 0 with b at 2: gap 2; advance the smaller, a moves to 4</span>
        <span className="ov244-cap k1">Compare a at 4 with b at 2: gap 2; advance b to 5</span>
        <span className="ov244-cap k2">Compare a at 4 with b at 5: gap 1, the best answer</span>
      </div>
      <div className="ov244-goal">Goal: answer many queries fast by merging two sorted position lists</div>
    </div>
  );
}
