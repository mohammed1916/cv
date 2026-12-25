export default function OverviewVisual() {
  return (
    <div className="ov1452" role="img" aria-label="Each person's list of companies is compared with others; a list fully contained in another is removed">
      <style>{`
        .ov1452 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1452 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1452 .keep { fill: var(--primary); opacity: .55; animation: ov1452-keep 4s ease-in-out infinite; }
        .ov1452 .drop { fill: var(--text-dim); opacity: .3; }
        .ov1452 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1452 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1452-keep { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1452 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="keep" x="14" y="14" width="140" height="26" rx="5" /><text x="22" y="27">Ann: {'{A, B, C}'}</text>
        <rect className="drop" x="14" y="50" width="140" height="26" rx="5" /><text x="22" y="63">Bo: {'{A, B}'}  (inside Ann)</text>
        <rect className="keep" x="14" y="86" width="140" height="26" rx="5" /><text x="22" y="99">Cy: {'{D}'}</text>
        <text className="cap" x="170" y="60">Keep only lists no other list contains.</text>
      </svg>
    </div>
  )
}
