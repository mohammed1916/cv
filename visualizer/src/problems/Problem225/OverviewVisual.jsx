export default function OverviewVisual() {
  const q = [2, 1];
  return (
    <div className="ov225" role="img" aria-label="Push 1 then 2 into a queue; each push rotates older values behind the new one so the front is always the stack top">
      <style>{`
.ov225 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov225 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov225 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov225 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov225 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov225 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov225 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov225-hl 6s infinite; }
.ov225 .k0 { animation-delay: 0s; } .ov225 .k1 { animation-delay: 2s; } .ov225 .k2 { animation-delay: 4s; }
.ov225 .mv { fill: var(--primary); animation: ov225-hl 6s infinite; opacity: 0.35; }
.ov225-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov225-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov225-cap 6s infinite; }
.ov225-cap.k1 { animation-delay: 2s; } .ov225-cap.k2 { animation-delay: 4s; }
.ov225-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov225-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov225-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov225 .hl, .ov225 .mv, .ov225-cap { animation: none; }
  .ov225 .hl, .ov225 .mv { opacity: 1; }
  .ov225-caps { display: flex; flex-direction: column; }
  .ov225-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        <text className="dm" x="20" y="20">front</text>
        {q.map((v, i) => (
          <g key={i}>
            <rect className="bx" x={20 + i * 56} y="30" width="46" height="36" rx="6" />
            <text className="tx" x={43 + i * 56} y="54">{v}</text>
          </g>
        ))}
        <rect className="hl k0" x="20" y="26" width="46" height="44" rx="8" />
        <rect className="hl k1" x="20" y="26" width="102" height="44" rx="8" />
        <rect className="hl k2" x="20" y="26" width="46" height="44" rx="8" />
        <text className="dm" x="190" y="100">pop returns the front: 2</text>
      </svg>
      <div className="ov225-caps">
        <span className="ov225-cap">Push 1: the queue is just [1], and 1 is the top</span>
        <span className="ov225-cap k1">Push 2: enqueue 2, then rotate 1 behind it, so the queue is [2, 1]</span>
        <span className="ov225-cap k2">Pop removes the front 2, which is the stack top</span>
      </div>
      <div className="ov225-goal">Goal: simulate LIFO order with a FIFO queue</div>
    </div>
  );
}
