export default function OverviewVisual() {
  return (
    <div className="ov1278" role="img" aria-label="A string is cut into parts, and each part is checked for how many letters must change to read the same both ways">
      <style>{`
        .ov1278 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1278 .part { fill: var(--surface2); stroke: var(--border); }
        .ov1278 .p2 { fill: var(--primary); opacity: .25; }
        .ov1278 .arrow { stroke: var(--primary); stroke-width: 2; fill: none; animation: ov1278-mirror 3s ease-in-out infinite; }
        .ov1278 text { fill: var(--text); font-size: 13px; text-anchor: middle; font-family: monospace; }
        .ov1278 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; font-family: inherit; }
        @keyframes ov1278-mirror { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1278 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 140">
        <rect className="part" x="20" y="20" width="80" height="40" rx="5" />
        <rect className="p2" x="120" y="20" width="80" height="40" rx="5" />
        <rect className="part" x="220" y="20" width="80" height="40" rx="5" />
        <text x="60" y="46">a b a</text>
        <text x="160" y="46">c d</text>
        <text x="260" y="46">b a</text>
        <path className="arrow" d="M30 72 Q60 92 90 72" />
        <text className="cap" x="20" y="106">Cut into k parts. Count letters to change so each part</text>
        <text className="cap" x="20" y="124">reads the same backwards and forwards. Minimise the total.</text>
      </svg>
    </div>
  )
}
