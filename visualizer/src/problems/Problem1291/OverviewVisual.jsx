export default function OverviewVisual() {
  return (
    <div className="ov1291" role="img" aria-label="Digits in a row where each digit is exactly one more than the digit to its left, such as 1 2 3 and 5 6 7">
      <style>{`
        .ov1291 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1291 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1291 .hit { fill: var(--primary); animation: ov1291-pop 4s ease-in-out infinite; }
        .ov1291 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1291 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1291-pop { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1291 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[1,2,3,4,5,6,7,8,9].map((d, i) => <g key={d}><rect className={d<=3?'hit':'d'} x={14+i*32} y="20" width="26" height="28" rx="4" /><text x={27+i*32} y="34">{d}</text></g>)}
        <text className="cap" x="14" y="80">Each digit is one more than the last: 123 and 567 qualify.</text>
        <text className="cap" x="14" y="98">Only the numbers in the given range are kept.</text>
      </svg>
    </div>
  )
}
