export default function OverviewVisual() {
  const seq = [1, 2, 3];
  return (
    <div className="ov284" role="img" aria-label="A one-value buffer always holds the next element, so peek reads it without consuming it and next hands it out and refills the buffer">
      <style>{`
.ov284 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov284 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov284 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov284 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov284 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov284 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov284 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov284-hl 6s infinite; }
.ov284 .k0 { animation-delay: 0s; } .ov284 .k1 { animation-delay: 2s; } .ov284 .k2 { animation-delay: 4s; }
.ov284 .mv { fill: var(--primary); animation: ov284-hl 6s infinite; opacity: 0.35; }
.ov284-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov284-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov284-cap 6s infinite; }
.ov284-cap.k1 { animation-delay: 2s; } .ov284-cap.k2 { animation-delay: 4s; }
.ov284-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov284-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov284-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov284 .hl, .ov284 .mv, .ov284-cap { animation: none; }
  .ov284 .hl, .ov284 .mv { opacity: 1; }
  .ov284-caps { display: flex; flex-direction: column; }
  .ov284-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {seq.map((v, i) => <g key={i}><rect className="bx" x={20 + i * 60} y="40" width="44" height="34" rx="6" /><text className="tx" x={42 + i * 60} y="63">{v}</text></g>)}
        <rect className="hl k0" x="20" y="16" width="44" height="58" rx="8" />
        <text className="dm" x="42" y="12">buffer</text>
        <rect className="hl k1" x="80" y="40" width="44" height="34" rx="6" />
        <rect className="hl k2" x="140" y="40" width="44" height="34" rx="6" />
      </svg>
      <div className="ov284-caps">
        <span className="ov284-cap">peek(): buffer holds 1, so peek returns 1 without moving on</span>
        <span className="ov284-cap k1">next(): returns the buffered 1 and refills the buffer with 2</span>
        <span className="ov284-cap k2">A later peek returns 2: the buffer always stays one step ahead</span>
      </div>
      <div className="ov284-goal">Goal: add peek to an iterator without changing what next returns</div>
    </div>
  );
}
