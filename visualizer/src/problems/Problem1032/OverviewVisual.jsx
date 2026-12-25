export default function OverviewVisual() {
  return (
    <div className="ov-1032" role="img" aria-label="Letters arrive one at a time into a stream; a stored word is reported when its letters match the most recent letters in reverse">
      <style>{`
        .ov-1032 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1032 .hit { animation: ov1032-h 3.6s ease-in-out infinite; }
        .ov-1032 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1032-h { 0%, 60% { opacity: 0.2; } 75%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1032 .hit { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'a b c d'.split(' ').map((c, i) => <g key={i}><rect x={14 + i * 40} y="26" width="30" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={29 + i * 40} y="45" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>)}
        <text className="hit" x="14" y="78" fontSize="12" fill="var(--primary)">stream ends with "cd": word "cd" found ✓</text>
        <text x="14" y="94" fontSize="11" fill="var(--text-dim)">a stored word is matched backwards from the newest letter</text>
      </svg>
      <p className="cap">Reverse the stored words into a trie; match the newest letters walking backward through the stream.</p>
    </div>
  );
}
