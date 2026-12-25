export default function OverviewVisual() {
  return (
    <div className="ov-1044" role="img" aria-label="A string with a binary search on length; a rolling window fingerprint finds two equal windows of the same length">
      <style>{`
        .ov-1044 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1044 .w1 { animation: ov1044-a 4.5s ease-in-out infinite; }
        .ov-1044 .w2 { animation: ov1044-b 4.5s ease-in-out infinite; }
        .ov-1044 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1044-a { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes ov1044-b { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @media (prefers-reduced-motion: reduce) { .ov-1044 .w1, .ov-1044 .w2 { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'banana'.split('').map((c, i) => <g key={i}><rect x={14 + i * 40} y="30" width="32" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={30 + i * 40} y="49" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>)}
        <rect className="w1" x="14" y="24" width="72" height="40" rx="7" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <rect className="w2" x="94" y="24" width="72" height="40" rx="7" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">equal hashes → check the text</text>
      </svg>
      <p className="cap">Binary search the length; for each length, hash every window in O(1) and confirm any match letter by letter.</p>
    </div>
  );
}
