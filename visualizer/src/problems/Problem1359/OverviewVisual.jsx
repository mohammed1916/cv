export default function OverviewVisual() {
  return (
    <div className="ov1359" role="img" aria-label="Pickup and delivery slots are placed in order; each delivery must come after its own pickup">
      <style>{`
        .ov1359 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1359 .p { fill: var(--primary); opacity: .6; }
        .ov1359 .d { fill: var(--surface2); stroke: var(--primary); }
        .ov1359 .slot { animation: ov1359-in 6s ease-in-out infinite; }
        .ov1359 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1359 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1359-in { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1359 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {['P1','D1','P2','D2'].map((t,i) => <g key={t} className="slot" style={{animationDelay:`${i*.4}s`}}><rect className={t[0]==='P'?'p':'d'} x={14+i*72} y="26" width="60" height="30" rx="5" /><text x={44+i*72} y="41">{t}</text></g>)}
        <text className="cap" x="14" y="92">Each order: its pickup slot comes before its delivery slot.</text>
      </svg>
    </div>
  )
}
