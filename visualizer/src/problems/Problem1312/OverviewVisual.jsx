export default function OverviewVisual() {
  return (
    <div className="ov1312" role="img" aria-label="Letters are inserted to mirror an uneven word, filling gaps on either side until it reads the same both ways">
      <style>{`
        .ov1312 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1312 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1312 .ins { fill: var(--primary); opacity: .6; animation: ov1312-in 4.5s ease-in-out infinite; }
        .ov1312 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1312 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1312-in { 0%,100% { opacity: .15; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1312 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {'abca'.split('').map((ch,i) => <g key={i}><rect className="c" x={60+i*36} y="18" width="30" height="30" rx="4" /><text x={75+i*36} y="33">{ch}</text></g>)}
        <rect className="ins" x="34" y="18" width="22" height="30" rx="4" />
        <rect className="ins" x="204" y="18" width="22" height="30" rx="4" />
        <text className="cap" x="20" y="92">Insert letters at either end; the mirror must match.</text>
        <text className="cap" x="20" y="110">Count the fewest insertions that make it a palindrome.</text>
      </svg>
    </div>
  )
}
