const css = `
.ov2570 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2570 svg { width: 100%; max-width: 420px; height: auto; }
.ov2570 .box { fill: var(--surface2); stroke: var(--border); }
.ov2570 .hi { fill: var(--primary); opacity: 0.35; }
.ov2570 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2570 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2570 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2570-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2570-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2570 .move { animation: ov2570-a 4s ease-in-out infinite; }
.ov2570 .pulse { animation: ov2570-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2570 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2570" role="img" aria-label="Two sorted id lists merged with shared ids summed">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[1,3],[2,5]].map(([id,v],i)=><g key={id}><rect className="box" x="40" y={18+i*34} width="80" height="26" rx="5" /><text x="80" y={31+i*34}>{id}:{v}</text></g>)}
        {[[1,4],[3,2]].map(([id,v],i)=><g key={id}><rect className="box" x="190" y={18+i*34} width="80" height="26" rx="5" /><text x="230" y={31+i*34}>{id}:{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">same id: add the values</text>
      </svg>
      <p className="cap">Merge two id-value lists and add values for shared ids</p>
    </div>
  )
}
