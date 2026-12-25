export default function OverviewVisual() {
  const inbox = [2, 1];
  return (
    <div className="ov232" role="img" aria-label="Pushes go onto an inbox stack; when a pop or peek is needed and the outbox is empty, the inbox is poured into the outbox, which reverses it">
      <style>{`
.ov232 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov232 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov232 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov232 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov232 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov232 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov232 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov232-hl 6s infinite; }
.ov232 .k0 { animation-delay: 0s; } .ov232 .k1 { animation-delay: 2s; } .ov232 .k2 { animation-delay: 4s; }
.ov232 .mv { fill: var(--primary); animation: ov232-hl 6s infinite; opacity: 0.35; }
.ov232-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov232-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov232-cap 6s infinite; }
.ov232-cap.k1 { animation-delay: 2s; } .ov232-cap.k2 { animation-delay: 4s; }
.ov232-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov232-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov232-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov232 .hl, .ov232 .mv, .ov232-cap { animation: none; }
  .ov232 .hl, .ov232 .mv { opacity: 1; }
  .ov232-caps { display: flex; flex-direction: column; }
  .ov232-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <text className="dm" x="90" y="16">inbox</text>
        <text className="dm" x="290" y="16">outbox</text>
        {inbox.map((v, i) => <g key={"i" + i}><rect className="bx" x="60" y={130 - i * 38} width="60" height="32" rx="6" /><text className="tx" x="90" y={151 - i * 38}>{v}</text></g>)}
        {[1, 2].map((v, i) => <g key={"o" + i}><rect className="bx" x="260" y={130 - i * 38} width="60" height="32" rx="6" /><text className="tx" x="290" y={151 - i * 38}>{v}</text></g>)}
        <rect className="hl k0" x="56" y="60" width="68" height="110" rx="8" />
        <rect className="hl k1" x="256" y="60" width="68" height="110" rx="8" />
        <rect className="hl k2" x="256" y="60" width="68" height="36" rx="8" />
        <text className="dm" x="190" y="170">pop returns 1, the oldest value</text>
      </svg>
      <div className="ov232-caps">
        <span className="ov232-cap">Push 1 then 2 into the inbox stack; 2 is on top</span>
        <span className="ov232-cap k1">Outbox is empty, so pour the inbox: 2 then 1 land in the outbox, reversing them</span>
        <span className="ov232-cap k2">Pop takes the top of the outbox, which is 1, the oldest value</span>
      </div>
      <div className="ov232-goal">Goal: FIFO behaviour from two LIFO stacks with amortised O(1) operations</div>
    </div>
  );
}
