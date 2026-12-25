export default function OverviewVisual() {
  const q = [[1, 2], [3, 4, 5, 6]];
  return (
    <div className="ov281" role="img" aria-label="A queue of iterators: take the front, return its value, and send that iterator to the back while it still has values">
      <style>{`
.ov281 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov281 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov281 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov281 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov281 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov281 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov281 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov281-hl 6s infinite; }
.ov281 .k0 { animation-delay: 0s; } .ov281 .k1 { animation-delay: 2s; } .ov281 .k2 { animation-delay: 4s; }
.ov281 .mv { fill: var(--primary); animation: ov281-hl 6s infinite; opacity: 0.35; }
.ov281-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov281-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov281-cap 6s infinite; }
.ov281-cap.k1 { animation-delay: 2s; } .ov281-cap.k2 { animation-delay: 4s; }
.ov281-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov281-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov281-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov281 .hl, .ov281 .mv, .ov281-cap { animation: none; }
  .ov281 .hl, .ov281 .mv { opacity: 1; }
  .ov281-caps { display: flex; flex-direction: column; }
  .ov281-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {q.map((v, i) => <g key={i}><text className="dm" x="20" y={30 + i * 46}>{"v" + (i + 1)}</text>{v.map((x, j) => <rect key={j} className="bx" x={60 + j * 42} y={14 + i * 46} width="36" height="32" rx="6" />)}{v.map((x, j) => <text key={"t" + j} className="tx" x={78 + j * 42} y={35 + i * 46}>{x}</text>)}</g>)}
        <rect className="hl k0" x="60" y="10" width="36" height="40" rx="6" />
        <rect className="hl k1" x="60" y="56" width="36" height="40" rx="6" />
        <text className="dm" x="190" y="130">order: 1, 3, 2, 4, 5, 6</text>
      </svg>
      <div className="ov281-caps">
        <span className="ov281-cap">Take v1 from the front: return 1, then v1 goes to the back of the queue</span>
        <span className="ov281-cap k1">Take v2: return 3; v2 goes to the back, and v1 still has 2</span>
        <span className="ov281-cap k2">Keep cycling: the output alternates until both lists run out</span>
      </div>
      <div className="ov281-goal">Goal: interleave any number of vectors fairly, one value at a time</div>
    </div>
  );
}
