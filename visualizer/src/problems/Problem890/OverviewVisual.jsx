export default function OverviewVisual() {
  return (
    <div className="ov-890" role="img" aria-label="A pattern word and candidate words; each candidate letter mapping is built and checked for conflicts">
      <style>{`
        .ov-890 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-890 .map { animation: ov890-map 4s ease-in-out infinite; }
        .ov-890 .m2 { animation-delay: 1.3s; }
        .ov-890 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov890-map { 0%, 100% { opacity: 0.25; } 35%, 75% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-890 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="20" fontSize="11" fill="var(--text-dim)">pattern: a b b</text>
        {['x', 'y', 'y'].map((ch, i) => <rect key={'p' + i} x={100 + i * 34} y="8" width="28" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" />)}
        <text x="10" y="58" fontSize="11" fill="var(--text-dim)">word: m n n</text>
        <g className="map"><text x="200" y="40" fontSize="11" fill="var(--primary)">a→m, b→n  ✓</text></g>
        <g className="map m2"><text x="200" y="76" fontSize="11" fill="#b45309">a→m, b→m  ✗</text></g>
        <text x="10" y="100" fontSize="11" fill="var(--text-dim)">a second letter may not reuse a mapped target</text>
      </svg>
      <p className="cap">Build a one-to-one letter map. A word matches only if the same letter always maps the same way.</p>
    </div>
  );
}
