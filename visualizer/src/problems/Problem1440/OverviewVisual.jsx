export default function OverviewVisual() {
  return (
    <div className="ov1440" role="img" aria-label="Comparisons are read one by one and their results are looked up as true or false, then the final answer is shown">
      <style>{`
        .ov1440 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1440 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1440 .res { fill: var(--primary); opacity: .6; animation: ov1440-res 4s ease-in-out infinite; }
        .ov1440 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1440 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1440-res { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1440 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <rect className="c" x="14" y="16" width="170" height="26" rx="5" /><text x="99" y="29">( a AND b ) OR c</text>
        <rect className="res" x="200" y="16" width="100" height="26" rx="5" /><text x="250" y="29">true</text>
        <text className="cap" x="14" y="72">Look up each named value, then combine with the operators.</text>
        <text className="cap" x="14" y="90">Parentheses first, then AND, then OR.</text>
      </svg>
    </div>
  )
}
