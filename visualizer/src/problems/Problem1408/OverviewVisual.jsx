export default function OverviewVisual() {
  return (
    <div className="ov1408" role="img" aria-label="Words are compared against each other; a word found inside a longer word is marked as a substring match">
      <style>{`
        .ov1408 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1408 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1408 .hit { fill: var(--primary); opacity: .5; animation: ov1408-hit 4s ease-in-out infinite; }
        .ov1408 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1408 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1408-hit { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1408 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <rect className="c" x="14" y="16" width="130" height="28" rx="5" /><text x="79" y="30">mass</text>
        <rect className="c" x="14" y="52" width="130" height="28" rx="5" /><text x="79" y="66">supermass</text>
        <rect className="hit" x="50" y="56" width="60" height="20" rx="4" />
        <text className="cap" x="160" y="62">"mass" sits inside "supermass"</text>
        <text className="cap" x="14" y="100">Collect every word that appears inside another word.</text>
      </svg>
    </div>
  )
}
