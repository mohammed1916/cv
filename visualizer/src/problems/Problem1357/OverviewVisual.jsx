export default function OverviewVisual() {
  return (
    <div className="ov1357" role="img" aria-label="A checkout line of customers; every nth customer gets a discount on their bill">
      <style>{`
        .ov1357 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1357 .p { fill: var(--surface2); stroke: var(--border); }
        .ov1357 .disc { fill: var(--primary); animation: ov1357-pop 4s ease-in-out infinite; }
        .ov1357 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1357 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1357-pop { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1357 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3,4,5,6].map(i => <g key={i}><circle className={i%3===0?'disc':'p'} cx={30+(i-1)*48} cy="40" r="16" /><text x={30+(i-1)*48} y="40">{i}</text></g>)}
        <text className="cap" x="14" y="88">Every third customer's bill is discounted.</text>
      </svg>
    </div>
  )
}
