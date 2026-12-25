export default function OverviewVisual() {
  return (
    <div className="ov-1048" role="img" aria-label="Words sorted by length; each word extends the chain from a shorter word that it contains after deleting one letter">
      <style>{`
        .ov-1048 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1048 .link { animation: ov1048-l 4s ease-in-out infinite; }
        .ov-1048 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1048-l { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1048 .link { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', 'ab', 'abc', 'abcd'].map((w, i) => <g key={w}><rect x={14 + i * 64} y="40" width="56" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={42 + i * 64} y="57" textAnchor="middle" fontSize="11" fill="var(--text)">{w}</text></g>)}
        {[0, 1, 2].map(i => <line key={i} className="link" x1={70 + i * 64} y1="53" x2={78 + i * 64} y2="53" stroke="var(--primary)" strokeWidth="3" />)}
        <text x="140" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each word = a shorter word plus one letter</text>
      </svg>
      <p className="cap">Sort by length; for each word, find the longest chain among words formed by removing one letter.</p>
    </div>
  );
}
