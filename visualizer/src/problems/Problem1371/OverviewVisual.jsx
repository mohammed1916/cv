export default function OverviewVisual() {
  return (
    <div className="ov1371" role="img" aria-label="A window over a string where every vowel count is even; a parity tracker shows which vowels are odd">
      <style>{`
        .ov1371 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1371 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1371 .vow { fill: var(--primary); opacity: .3; }
        .ov1371 .win { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1371-win 6s ease-in-out infinite; }
        .ov1371 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1371 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1371-win { 0%,100% { transform: translateX(0); } 50% { transform: translateX(96px); } }
        @media (prefers-reduced-motion: reduce) { .ov1371 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {'eleetminicoat'.split('').map((ch,i) => <g key={i}><rect className={'aeiou'.includes(ch)?'vow':'c'} x={10+i*24} y="22" width="20" height="28" rx="3" /><text x={20+i*24} y="36">{ch}</text></g>)}
        <rect className="win" x="6" y="16" width="140" height="40" rx="5" />
        <text className="cap" x="10" y="92">Longest stretch where each vowel shows up an even number of times.</text>
      </svg>
    </div>
  )
}
