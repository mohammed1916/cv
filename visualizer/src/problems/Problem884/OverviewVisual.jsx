export default function OverviewVisual() {
  return (
    <div className="ov-884" role="img" aria-label="Words from two sentences shown as chips; repeated words cross out and the single words stay">
      <style>{`
        .ov-884 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-884 .dup { animation: ov884-cross 4.5s ease-in-out infinite; }
        .ov-884 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov884-cross { 0%, 30% { opacity: 1; } 50%, 100% { opacity: 0.3; } }
        @media (prefers-reduced-motion: reduce) { .ov-884 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['red', 0], ['blue', 1], ['red', 2], ['cat', 3]].map(([w, i]) => (
          <g key={'a' + i} className={w === 'red' ? 'dup' : ''}>
            <rect x={14 + i * 62} y="22" width="54" height="22" rx="11" fill="var(--surface2)" stroke="var(--border)" />
            <text x={41 + i * 62} y="37" textAnchor="middle" fontSize="10" fill="var(--text)">{w}</text>
          </g>
        ))}
        {[['cat', 0], ['dog', 1], ['red', 2]].map(([w, i]) => (
          <g key={'b' + i} className={w === 'red' ? 'dup' : ''}>
            <rect x={14 + i * 62} y="70" width="54" height="22" rx="11" fill="var(--surface2)" stroke="var(--border)" />
            <text x={41 + i * 62} y="85" textAnchor="middle" fontSize="10" fill="var(--text)">{w}</text>
          </g>
        ))}
        <text x="230" y="40" fontSize="11" fill="var(--primary)">singles kept</text>
      </svg>
      <p className="cap">Tally each word across both lists. Keep only the words that appear exactly once.</p>
    </div>
  );
}
